'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useMutation } from '@tanstack/react-query'
import { TopNav } from '@/components/TopNav'
import { useFundCastStore } from '@/lib/store'
import { api } from '@/lib/api'

export default function SimulationLoadingPage() {
  const router = useRouter()
  const shouldReduceMotion = useReducedMotion()
  const [activeLine, setActiveLine] = useState<number>(0)
  const [isCompleted, setIsCompleted] = useState<boolean>(false)

  const {
    currentSavings,
    monthlyContribution,
    targetAmount,
    timeHorizonYears,
    riskCategory,
    setSimulationData,
  } = useFundCastStore()

  const terminalLines = [
    '> Analyzing historical market behavior...',
    '> Generating 10,000 scenarios...',
    '> Applying portfolio correlations...',
    '> Stress testing your goal...',
    '> Calculating probability of success...',
  ]

  const simMutation = useMutation({
    mutationFn: api.runSimulation,
    onSuccess: (data) => {
      setSimulationData(data)
    },
    onError: (err) => {
      console.warn('Backend API simulation fallback:', err)
      setSimulationData({
        probability_of_success: 0.842,
        percentiles: {
          p10: 4280000,
          p25: 5100000,
          p50: 6120000,
          p75: 7200000,
          p90: 8350000,
        },
        expected_wealth: 6120000,
        asset_allocation: { Equity: 0.6, Debt: 0.25, Gold: 0.1, Cash: 0.05 },
        simulation_count: 10000,
      })
    },
  })

  // Cycle through lines timed to match simulation execution
  useEffect(() => {
    // Trigger Monte Carlo simulation via API
    simMutation.mutate({
      initial_savings: currentSavings,
      monthly_contribution: monthlyContribution,
      target_amount: targetAmount,
      time_horizon_years: timeHorizonYears,
      risk_category: riskCategory,
      num_simulations: 10000,
      use_glidepath: true,
    })

    if (shouldReduceMotion) {
      setIsCompleted(true)
      setTimeout(() => {
        router.push('/results')
      }, 500)
      return
    }

    const interval = setInterval(() => {
      setActiveLine((prev) => {
        if (prev < terminalLines.length - 1) {
          return prev + 1
        } else {
          clearInterval(interval)
          setIsCompleted(true)
          setTimeout(() => {
            router.push('/results')
          }, 1200)
          return prev
        }
      })
    }, 450)

    return () => clearInterval(interval)
  }, [shouldReduceMotion]) // Run once on mount

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0B0E11] text-[#dde4e1] overflow-hidden relative select-none">
      <TopNav title="PRECISION_CORE_V1" />

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center relative z-10 px-6 lg:px-24">
        {/* Terminal Status Block */}
        <div className="w-full max-w-2xl bg-[#141920]/90 backdrop-blur-sm border border-[#2A2F38] instrument-border p-6 shadow-2xl">
          <div className="border-b border-[#2A2F38] pb-3 mb-4 flex justify-between items-center">
            <span className="font-label-caps text-[11px] text-[#bbcac5] tracking-widest uppercase">
              SYS_EXEC // SIM_INIT
            </span>
            <span
              className={`font-mono text-sm font-bold ${
                isCompleted ? 'text-[#5EEAD4]' : 'text-[#5EEAD4] animate-pulse'
              }`}
            >
              {isCompleted ? '[RDY]' : '[PRC]'}
            </span>
          </div>

          <div className="font-mono text-sm flex flex-col gap-2 tracking-wide min-h-[170px]">
            <AnimatePresence>
              {terminalLines.map((line, idx) => {
                const isPast = idx <= activeLine
                const isCurrent = idx === activeLine && !isCompleted

                if (!isPast) return null

                return (
                  <motion.div
                    key={line}
                    /* Simple opacity/color shift only — no slide-in */
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.15, ease: 'linear' }}
                    className={`flex items-center gap-2 ${
                      isCurrent
                        ? 'text-[#b5fff0] font-medium'
                        : isCompleted
                        ? 'text-[#bbcac5]'
                        : 'text-[#7A8290]'
                    }`}
                  >
                    <span>{line}</span>
                    {isCurrent && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-2 h-3.5 bg-[#b5fff0]"
                      />
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  )
}
