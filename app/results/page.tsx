'use client'

import React, { useState } from 'react'
import { TopNav } from '@/components/TopNav'
import { Footer } from '@/components/Footer'
import { ProbabilityGauge } from '@/components/ProbabilityGauge'
import { ScenarioCard } from '@/components/ScenarioCard'
import { ProbabilityConeChart } from '@/components/ProbabilityConeChart'
import { useFundCastStore } from '@/lib/store'
import { Plus, Minus } from 'lucide-react'

const formatCurrencyLakhs = (val: number) => {
  if (val >= 10000000) {
    return `₹${(val / 10000000).toFixed(1)}Cr`
  }
  if (val >= 100000) {
    return `₹${(val / 100000).toFixed(1)}L`
  }
  return `₹${val.toLocaleString()}`
}

export default function ResultsPage() {
  const [faqOpen, setFaqOpen] = useState(true)

  const {
    targetAmount,
    timeHorizonYears,
    monthlyContribution,
    currentSavings,
    riskCategory,
    simulationData,
  } = useFundCastStore()

  // Real data readouts (with fallback if user navigates directly to /results)
  const probSuccess = simulationData ? simulationData.probability_of_success : 0.842
  const percentiles = simulationData
    ? simulationData.percentiles
    : { p10: 4280000, p25: 5100000, p50: 6120000, p75: 7200000, p90: 8350000 }
  const alloc = simulationData
    ? simulationData.asset_allocation
    : { Equity: 0.6, Debt: 0.25, Gold: 0.1, Cash: 0.05 }

  const eqPct = Math.round((alloc.Equity || 0.5) * 100)
  const debtPct = Math.round((alloc.Debt || 0.35) * 100)
  const goldPct = Math.round((alloc.Gold || 0.1) * 100)
  const cashPct = Math.max(0, 100 - eqPct - debtPct - goldPct)

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11] text-[#e5e7eb]">
      <TopNav title="PRECISION_CORE" version="V1" showSync />

      <main className="flex-grow">
        {/* Hero Probability Chart with Recharts Cone */}
        <section className="relative w-full min-h-[460px] overflow-hidden bg-[#0B0E11] border-b border-[#374151] p-6 lg:p-12 flex flex-col justify-between">
          {/* Top Probability Gauge Annotation */}
          <div className="flex justify-between items-start z-10">
            <div>
              <div className="font-mono text-xs text-[#9ca3af] uppercase tracking-widest mb-1">
                MONTE CARLO PROJECTION (10,000 SCENARIOS)
              </div>
              <div className="font-serif text-2xl text-[#b5fff0]">
                Wealth Range Cone & Goal Threshold
              </div>
            </div>

            <ProbabilityGauge
              value={`${(probSuccess * 100).toFixed(1)}%`}
              label="PROBABILITY OF SUCCESS"
              confidence="95%"
              variance="10,000 runs"
              goalText={formatCurrencyLakhs(targetAmount)}
              size="lg"
            />
          </div>

          {/* Interactive Recharts Probability Cone (P10/P50/P90 + Goal line) */}
          <div className="w-full h-[320px] mt-6 z-10">
            <ProbabilityConeChart
              p10={percentiles.p10}
              p50={percentiles.p50}
              p90={percentiles.p90}
              initialSavings={currentSavings}
              targetAmount={targetAmount}
              timeHorizonYears={timeHorizonYears}
            />
          </div>
        </section>

        {/* Data Strip with Real Goal Inputs */}
        <section className="w-full border-b border-[#374151] bg-[#0B0E11]">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between py-4 font-mono text-sm tracking-wide text-[#e5e7eb] divide-y md:divide-y-0 md:divide-x divide-[#374151]">
              <div className="w-full md:w-1/4 py-2 md:py-0 text-center md:text-left md:pr-4 flex justify-between md:block">
                <span className="text-[#9ca3af]">Goal:</span>{' '}
                <span className="font-serif text-lg text-[#e5e7eb]">
                  {formatCurrencyLakhs(targetAmount)}
                </span>
              </div>
              <div className="w-full md:w-1/4 py-2 md:py-0 text-center md:px-4 flex justify-between md:block">
                <span className="text-[#9ca3af]">Timeline:</span>{' '}
                <span className="font-serif text-lg text-[#e5e7eb]">
                  {timeHorizonYears} Yrs
                </span>
              </div>
              <div className="w-full md:w-1/4 py-2 md:py-0 text-center md:px-4 flex justify-between md:block">
                <span className="text-[#9ca3af]">Monthly SIP:</span>{' '}
                <span className="font-serif text-lg text-[#e5e7eb]">
                  {formatCurrencyLakhs(monthlyContribution)}
                </span>
              </div>
              <div className="w-full md:w-1/4 py-2 md:py-0 text-center md:text-right md:pl-4 flex justify-between md:block">
                <span className="text-[#9ca3af]">Risk:</span>{' '}
                <span className="font-serif text-lg text-[#e5e7eb]">{riskCategory}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Real Outcome Comparison Section */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-16">
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ScenarioCard
                scenarioId="P10"
                label="Conservative (P10)"
                probability={formatCurrencyLakhs(percentiles.p10)}
              />
              <ScenarioCard
                scenarioId="P50"
                label="Expected (P50)"
                probability={formatCurrencyLakhs(percentiles.p50)}
                isSelected
              />
              <ScenarioCard
                scenarioId="P90"
                label="Optimistic (P90)"
                probability={formatCurrencyLakhs(percentiles.p90)}
              />
            </div>
          </section>

          {/* Real Asset Allocation Stacked Bar */}
          <section className="flex flex-col gap-4">
            <h3 className="font-mono text-xs tracking-widest text-[#9ca3af] uppercase">
              Asset Allocation ({riskCategory} Model)
            </h3>

            <div className="w-full h-8 flex overflow-hidden border border-[#374151]">
              <div
                className="bg-blue-600/80 h-full flex items-center justify-center font-mono text-xs text-white"
                style={{ width: `${eqPct}%` }}
                title={`Equity ${eqPct}%`}
              >
                {eqPct > 5 ? `${eqPct}%` : ''}
              </div>
              <div
                className="bg-purple-600/80 h-full flex items-center justify-center font-mono text-xs text-white border-l border-[#374151]"
                style={{ width: `${debtPct}%` }}
                title={`Debt ${debtPct}%`}
              >
                {debtPct > 5 ? `${debtPct}%` : ''}
              </div>
              <div
                className="bg-yellow-600/80 h-full flex items-center justify-center font-mono text-xs text-white border-l border-[#374151]"
                style={{ width: `${goldPct}%` }}
                title={`Gold ${goldPct}%`}
              >
                {goldPct > 5 ? `${goldPct}%` : ''}
              </div>
              <div
                className="bg-gray-600/80 h-full flex items-center justify-center font-mono text-xs text-white border-l border-[#374151]"
                style={{ width: `${cashPct}%` }}
                title={`Cash ${cashPct}%`}
              >
                {cashPct > 5 ? `${cashPct}%` : ''}
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-6 font-mono text-xs text-[#9ca3af] mt-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-600/80 block border border-[#374151]" />
                Equity ({eqPct}%)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-purple-600/80 block border border-[#374151]" />
                Debt ({debtPct}%)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-yellow-600/80 block border border-[#374151]" />
                Gold ({goldPct}%)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-gray-600/80 block border border-[#374151]" />
                Cash ({cashPct}%)
              </div>
            </div>
          </section>

          {/* FAQ Expandable Accordion */}
          <section className="border-t border-b border-[#374151] py-4">
            <div
              onClick={() => setFaqOpen(!faqOpen)}
              className="font-mono text-sm tracking-wide text-[#e5e7eb] flex justify-between items-center cursor-pointer select-none"
            >
              <span>Why is my probability {(probSuccess * 100).toFixed(1)}%?</span>
              <span className="text-[#9ca3af] font-mono text-lg">
                {faqOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </div>
            {faqOpen && (
              <div className="pt-4 font-sans text-sm text-[#9ca3af] leading-relaxed">
                <p>
                  The {(probSuccess * 100).toFixed(1)}% probability indicates that out of 10,000 simulated Monte Carlo market scenarios, your current investment plan achieves or exceeds the {formatCurrencyLakhs(targetAmount)} goal in {Math.round(probSuccess * 10000).toLocaleString()} of them. This calculation incorporates your {riskCategory} asset allocation ({eqPct}% Equity), compounding monthly contributions of {formatCurrencyLakhs(monthlyContribution)}, and dynamic glidepath de-risking over your {timeHorizonYears}-year time horizon.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
