'use client'

import React, { useState, useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import { TopNav } from '@/components/TopNav'
import { Footer } from '@/components/Footer'
import { ProbabilityGauge } from '@/components/ProbabilityGauge'
import { ProbabilityConeChart } from '@/components/ProbabilityConeChart'
import { ExplainabilityPanel } from '@/components/ExplainabilityPanel'
import { AnimatedNumber } from '@/components/AnimatedNumber'
import { useFundCastStore } from '@/lib/store'
import { useDebounce } from '@/lib/useDebounce'
import { api } from '@/lib/api'
import { Loader2, RefreshCw } from 'lucide-react'

export default function SimulatorPage() {
  const {
    monthlyContribution,
    currentSavings,
    targetAmount,
    timeHorizonYears,
    riskCategory,
    simulationData,
    setGoalData,
    setRiskData,
    setSimulationData,
  } = useFundCastStore()

  // 1. Live What-If Slider States
  const [monthlySip, setMonthlySip] = useState<number>(monthlyContribution)
  const [goalAmount, setGoalAmount] = useState<number>(targetAmount)
  const [horizonYears, setHorizonYears] = useState<number>(timeHorizonYears)
  const [riskProfile, setRiskProfile] = useState<string>(riskCategory)
  const [initialInv, setInitialInv] = useState<number>(currentSavings)

  // Debounced state (400ms)
  const debouncedSip = useDebounce(monthlySip, 400)
  const debouncedGoal = useDebounce(goalAmount, 400)
  const debouncedHorizon = useDebounce(horizonYears, 400)
  const debouncedRisk = useDebounce(riskProfile, 400)
  const debouncedInitial = useDebounce(initialInv, 400)

  // Simulation outputs
  const [liveProbability, setLiveProbability] = useState<number>(
    simulationData ? simulationData.probability_of_success : 0.842
  )
  const [livePercentiles, setLivePercentiles] = useState(
    simulationData
      ? simulationData.percentiles
      : { p10: 4280000, p25: 5100000, p50: 6120000, p75: 7200000, p90: 8350000 }
  )

  // 2. Reverse Calculator States
  const [targetProbInput, setTargetProbInput] = useState<number>(0.85)
  const [reverseResultSip, setReverseResultSip] = useState<number | null>(null)

  // 3. Stress Test Panel States
  const [activeProtocol, setActiveProtocol] = useState<string>('2008-style Crash')
  const [normalProb, setNormalProb] = useState<number>(0.842)
  const [stressedProb, setStressedProb] = useState<number>(0.670)
  const [drawdown, setDrawdown] = useState<number>(-38.4)
  const [recoveryYears, setRecoveryYears] = useState<number>(4.2)
  const [sharpe, setSharpe] = useState<number>(0.84)

  const protocols = ['Normal', '2008-style Crash', 'Recession', 'High Inflation', 'Custom']
  const riskCategories = ['Conservative', 'Moderate', 'Growth', 'Aggressive']
  const targetProbOptions = [0.70, 0.80, 0.85, 0.90, 0.95]

  // API Mutations
  const liveSimMutation = useMutation({
    mutationFn: api.runSimulation,
    onSuccess: (data) => {
      setLiveProbability(data.probability_of_success)
      setLivePercentiles(data.percentiles)
      setSimulationData(data)
    },
  })

  const reverseMutation = useMutation({
    mutationFn: api.reverseCalculate,
    onSuccess: (data) => {
      setReverseResultSip(data.recommended_monthly_contribution)
    },
  })

  const stressMutation = useMutation({
    mutationFn: api.runStressTest,
    onSuccess: (data) => {
      setNormalProb(data.normal_probability)
      setStressedProb(data.stressed_probability)
      setDrawdown(data.max_drawdown_pct)
      setRecoveryYears(data.recovery_time_years)
      setSharpe(data.sharpe_ratio)
    },
  })

  // 400ms Debounce Effect for Live What-If Simulation
  useEffect(() => {
    setGoalData({
      monthlyContribution: debouncedSip,
      targetAmount: debouncedGoal,
      timeHorizonYears: debouncedHorizon,
      currentSavings: debouncedInitial,
    })
    setRiskData({ riskCategory: debouncedRisk })

    liveSimMutation.mutate({
      initial_savings: debouncedInitial,
      monthly_contribution: debouncedSip,
      target_amount: debouncedGoal,
      time_horizon_years: debouncedHorizon,
      risk_category: debouncedRisk,
      num_simulations: 5000,
      use_glidepath: true,
    })
  }, [debouncedSip, debouncedGoal, debouncedHorizon, debouncedRisk, debouncedInitial])

  // Reverse Calculate Trigger
  const handleCalculateReverse = (prob: number) => {
    setTargetProbInput(prob)
    reverseMutation.mutate({
      initial_savings: initialInv,
      target_amount: goalAmount,
      time_horizon_years: horizonYears,
      target_probability: prob,
      risk_category: riskProfile,
      num_simulations: 3000,
    })
  }

  // Stress Test Trigger
  const handleProtocolChange = (prot: string) => {
    setActiveProtocol(prot)
    stressMutation.mutate({
      initial_savings: initialInv,
      monthly_contribution: monthlySip,
      target_amount: goalAmount,
      time_horizon_years: horizonYears,
      risk_category: riskProfile,
      protocol: prot,
      num_simulations: 3000,
    })
  }

  const probDelta = Math.round((stressedProb - normalProb) * 100)

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11] text-[#dde4e1]">
      <TopNav title="FundCast Simulator" showSync />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 lg:px-8 py-8 flex flex-col gap-12">
        {/* Header Title */}
        <div className="border-b border-[#2A2F38] pb-4 flex justify-between items-end">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-[#dde4e1]">
              Interactive Quantitative Engine.
            </h1>
            <p className="font-mono text-xs text-[#bbcac5] mt-1 tracking-wider uppercase">
              What-If Parameters • Reverse SIP Solver • Stress Testing
            </p>
          </div>

          <div className="flex items-center gap-2">
            {liveSimMutation.isPending && (
              <span className="font-mono text-xs text-[#5EEAD4] flex items-center gap-1.5 bg-[#5EEAD4]/10 px-3 py-1 border border-[#5EEAD4]/30 rounded">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Recalculating...</span>
              </span>
            )}
          </div>
        </div>

        {/* SECTION 1: WHAT-IF SIMULATOR SLIDERS & LIVE RECHARTS CONE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#141920] border border-[#2A2F38] instrument-border p-6 rounded-sm shadow-xl">
          {/* Sliders Area */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border-b border-[#2A2F38] pb-3">
              <h2 className="font-serif text-xl text-[#5EEAD4]">
                1. What-If Parameter Sliders
              </h2>
              <p className="font-mono text-xs text-[#bbcac5] mt-0.5">
                Debounced 400ms • Real-time API recalculation
              </p>
            </div>

            {/* Slider 1: Monthly Contribution */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#dde4e1] uppercase">Monthly Contribution (SIP)</span>
                <span className="text-[#5EEAD4] font-bold text-sm">
                  <AnimatedNumber value={monthlySip} format="currency" />
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="200000"
                step="5000"
                value={monthlySip}
                onChange={(e) => setMonthlySip(Number(e.target.value))}
                className="w-full accent-[#5EEAD4] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[#bbcac5]">
                <span>₹5,000</span>
                <span>₹2,000,000</span>
              </div>
            </div>

            {/* Slider 2: Target Goal Amount */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#dde4e1] uppercase">Target Goal Amount</span>
                <span className="text-[#5EEAD4] font-bold text-sm">
                  <AnimatedNumber value={goalAmount} format="currency" />
                </span>
              </div>
              <input
                type="range"
                min="500000"
                max="50000000"
                step="500000"
                value={goalAmount}
                onChange={(e) => setGoalAmount(Number(e.target.value))}
                className="w-full accent-[#5EEAD4] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[#bbcac5]">
                <span>₹500,000</span>
                <span>₹50,000,000</span>
              </div>
            </div>

            {/* Slider 3: Time Horizon */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#dde4e1] uppercase">Time Horizon</span>
                <span className="text-[#5EEAD4] font-bold text-sm">
                  <AnimatedNumber value={horizonYears} format="number" /> Yrs
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={horizonYears}
                onChange={(e) => setHorizonYears(Number(e.target.value))}
                className="w-full accent-[#5EEAD4] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[#bbcac5]">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>

            {/* Slider 4: Risk Profile Selection */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs text-[#dde4e1] uppercase">Risk Profile</span>
              <div className="grid grid-cols-2 gap-2">
                {riskCategories.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRiskProfile(r)}
                    className={`py-2 px-3 text-xs font-mono border text-center transition-colors uppercase ${
                      riskProfile === r
                        ? 'bg-[#5EEAD4] text-[#0B0E11] border-[#5EEAD4] font-bold'
                        : 'bg-[#0B0E11] text-[#dde4e1] border-[#2A2F38] instrument-border hover:border-[#5EEAD4]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Graph & Probability Readout */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 border-l lg:border-l border-[#2A2F38] lg:pl-6">
            <div className="flex justify-between items-center border-b border-[#2A2F38] pb-3">
              <div>
                <span className="font-mono text-xs text-[#bbcac5] uppercase">LIVE PROJECTION</span>
                <h3 className="font-serif text-lg text-[#dde4e1]">Probability Cone</h3>
              </div>

              <div className="flex flex-col items-end">
                <span className="font-mono text-xs text-[#bbcac5] uppercase">LIVE PROBABILITY</span>
                <span className="font-serif text-3xl text-[#5EEAD4] font-bold">
                  <AnimatedNumber value={liveProbability * 100} format="percent" decimals={1} />
                </span>
              </div>
            </div>

            <div className="h-[280px] w-full">
              <ProbabilityConeChart
                p10={livePercentiles.p10}
                p50={livePercentiles.p50}
                p90={livePercentiles.p90}
                initialSavings={initialInv}
                targetAmount={goalAmount}
                timeHorizonYears={horizonYears}
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: REVERSE CALCULATOR PANEL */}
        <section className="bg-[#141920] border border-[#2A2F38] instrument-border p-6 rounded-sm shadow-xl flex flex-col gap-6">
          <div className="border-b border-[#2A2F38] pb-3 flex justify-between items-center">
            <div>
              <h2 className="font-serif text-xl text-[#5EEAD4]">
                2. Reverse Target SIP Calculator
              </h2>
              <p className="font-mono text-xs text-[#bbcac5] mt-0.5">
                Solves required monthly contribution via binary search algorithm
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCalculateReverse(targetProbInput)}
              disabled={reverseMutation.isPending}
              className="bg-[#5EEAD4] text-[#0B0E11] px-5 py-2 text-xs font-mono uppercase font-bold hover:bg-[#6ef9e2] transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {reverseMutation.isPending ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Solving SIP...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Solve Required SIP</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Target Probability Buttons */}
            <div className="md:col-span-7 flex flex-col gap-3">
              <span className="font-mono text-xs text-[#dde4e1] uppercase">
                Select Target Success Probability:
              </span>
              <div className="flex flex-wrap gap-3">
                {targetProbOptions.map((prob) => (
                  <button
                    key={prob}
                    type="button"
                    onClick={() => handleCalculateReverse(prob)}
                    className={`px-4 py-2 text-xs font-mono border transition-all ${
                      targetProbInput === prob
                        ? 'bg-[#5EEAD4] text-[#0B0E11] border-[#5EEAD4] font-bold'
                        : 'bg-[#0B0E11] text-[#dde4e1] border-[#2A2F38] instrument-border hover:border-[#5EEAD4]'
                    }`}
                  >
                    {(prob * 100).toFixed(0)}% Target
                  </button>
                ))}
              </div>
            </div>

            {/* Solved Result Display */}
            <div className="md:col-span-5 bg-[#0B0E11] border border-[#5EEAD4]/30 p-4 rounded flex flex-col justify-center items-center text-center">
              <span className="font-mono text-xs text-[#bbcac5] uppercase">
                Required Monthly Contribution:
              </span>
              <span className="font-serif text-3xl text-[#5EEAD4] font-bold mt-1">
                <AnimatedNumber
                  value={reverseResultSip || monthlySip}
                  format="currency"
                />
              </span>
              <span className="font-mono text-[10px] text-[#bbcac5] mt-1">
                To reach <AnimatedNumber value={goalAmount} format="currency" /> with {(targetProbInput * 100).toFixed(0)}% probability
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 3: STRESS TEST SHOCK PANEL */}
        <section className="bg-[#141920] border border-[#2A2F38] instrument-border p-6 rounded-sm shadow-xl flex flex-col gap-6">
          <div className="border-b border-[#2A2F38] pb-3">
            <h2 className="font-serif text-xl text-[#F59E0B]">
              3. Stress Test Market Shock Panel
            </h2>
            <p className="font-mono text-xs text-[#bbcac5] mt-0.5">
              Simulates market crash protocols & renders probability delta
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Protocol Choice Buttons */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-[#dde4e1] uppercase">
                Select Market Shock Protocol:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {protocols.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleProtocolChange(p)}
                    className={`p-3 text-xs font-mono border text-center transition-all uppercase ${
                      activeProtocol === p
                        ? 'bg-[#F59E0B] text-[#0B0E11] border-[#F59E0B] font-bold'
                        : 'bg-[#0B0E11] text-[#dde4e1] border-[#2A2F38] instrument-border hover:border-[#F59E0B]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Normal vs Stressed Readout + Delta */}
            <div className="lg:col-span-6 bg-[#0B0E11] border border-[#2A2F38] p-5 rounded flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-[#2A2F38] pb-3">
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-[#5EEAD4] uppercase">Normal Prob</span>
                  <span className="font-serif text-2xl text-[#5EEAD4]">
                    <AnimatedNumber value={normalProb * 100} format="percent" decimals={1} />
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="font-mono text-xs text-[#F59E0B] uppercase">Delta</span>
                  <span className="font-mono text-base font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 border border-[#F59E0B]/30 rounded">
                    <AnimatedNumber value={probDelta} format="number" />%
                  </span>
                </div>

                <div className="flex flex-col text-right">
                  <span className="font-mono text-xs text-[#F59E0B] uppercase">Stressed Prob</span>
                  <span className="font-serif text-2xl text-[#F59E0B]">
                    <AnimatedNumber value={stressedProb * 100} format="percent" decimals={1} />
                  </span>
                </div>
              </div>

              {/* Stress Metrics */}
              <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                <div className="bg-[#141920] p-2 border border-[#2A2F38]">
                  <span className="text-[#bbcac5] text-[10px] block">MAX DRAWDOWN</span>
                  <span className="text-[#F59E0B] font-bold">
                    <AnimatedNumber value={drawdown} format="number" decimals={1} />%
                  </span>
                </div>
                <div className="bg-[#141920] p-2 border border-[#2A2F38]">
                  <span className="text-[#bbcac5] text-[10px] block">RECOVERY</span>
                  <span className="text-[#dde4e1] font-bold">
                    <AnimatedNumber value={recoveryYears} format="number" decimals={1} /> YRS
                  </span>
                </div>
                <div className="bg-[#141920] p-2 border border-[#2A2F38]">
                  <span className="text-[#bbcac5] text-[10px] block">SHARPE</span>
                  <span className="text-[#5EEAD4] font-bold">
                    <AnimatedNumber value={sharpe} format="number" decimals={2} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: FACTOR EXPLAINABILITY PANEL */}
        <section>
          <ExplainabilityPanel
            probability={liveProbability}
            initialSavings={initialInv}
            monthlyContribution={monthlySip}
            targetAmount={goalAmount}
            timeHorizonYears={horizonYears}
            riskCategory={riskProfile}
          />
        </section>
      </main>

      <Footer minimal />
    </div>
  )
}
