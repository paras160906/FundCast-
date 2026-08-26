'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { TopNav } from '@/components/TopNav'
import { Footer } from '@/components/Footer'
import { GoalCard } from '@/components/GoalCard'
import { useFundCastStore } from '@/lib/store'
import { parseCurrencyInput } from '@/lib/utils'
import { api } from '@/lib/api'
import { ArrowRight, Loader2 } from 'lucide-react'

export default function GoalCreationPage() {
  const router = useRouter()
  const {
    selectedGoal,
    targetAmount,
    targetDate,
    currentSavings,
    monthlyContribution,
    riskCategory,
    setGoalData,
    resetStore,
  } = useFundCastStore()

  // Local raw input strings to support typing "₹50,00,000", "50L", "50", etc.
  const [rawTargetAmount, setRawTargetAmount] = useState<string>(String(targetAmount))
  const [rawCurrentSavings, setRawCurrentSavings] = useState<string>(String(currentSavings))
  const [rawMonthlyContrib, setRawMonthlyContrib] = useState<string>(String(monthlyContribution))

  const goals = [
    { title: 'Home', range: '₹20L–1Cr', defaultTarget: 5000000 },
    { title: 'Car', range: '₹8L–40L', defaultTarget: 1500000 },
    { title: 'Education', range: '₹15L–60L', defaultTarget: 3000000 },
    { title: 'Wedding', range: '₹10L–50L', defaultTarget: 2500000 },
    { title: 'Retirement', range: '₹2Cr–10Cr', defaultTarget: 5000000 },
    { title: 'Emergency Fund', range: '₹5L–15L', defaultTarget: 1000000 },
    { title: 'Vacation', range: '₹2L–10L', defaultTarget: 500000 },
    { title: 'Custom', range: 'USER DEFINED', defaultTarget: 5000000 },
  ]

  const handleSelectGoal = (g: { title: string; defaultTarget: number }) => {
    setGoalData({ selectedGoal: g.title, targetAmount: g.defaultTarget })
    setRawTargetAmount(String(g.defaultTarget))
  }

  const createGoalMutation = useMutation({
    mutationFn: api.createGoal,
    onSuccess: (data) => {
      setGoalData({ createdGoalId: data.id })
      router.push('/risk-assessment')
    },
    onError: (err) => {
      console.warn('Backend API offline or goal creation error:', err)
      router.push('/risk-assessment')
    },
  })

  const handleExecute = () => {
    const parsedTarget = parseCurrencyInput(rawTargetAmount, true) || targetAmount
    const parsedSavings = parseCurrencyInput(rawCurrentSavings, false) || currentSavings
    const parsedMonthly = parseCurrencyInput(rawMonthlyContrib, false) || monthlyContribution

    const targetYr = new Date(targetDate).getFullYear() || 2032
    const currentYr = new Date().getFullYear() || 2026
    const horizon = Math.max(1, targetYr - currentYr)

    console.log('[GoalCreation Execution]:', {
      rawTargetAmount,
      parsedTarget,
      parsedSavings,
      parsedMonthly,
      horizon,
    })

    setGoalData({
      targetAmount: parsedTarget,
      currentSavings: parsedSavings,
      monthlyContribution: parsedMonthly,
      timeHorizonYears: horizon,
    })

    createGoalMutation.mutate({
      name: `${selectedGoal} Objective`,
      target_amount: parsedTarget,
      target_date: targetDate,
      current_savings: parsedSavings,
      monthly_contribution: parsedMonthly,
      risk_category: riskCategory,
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11] text-[#dde4e1]">
      <TopNav title="FundCast" />

      <main className="flex-grow w-full max-w-[1440px] mx-auto px-6 py-12 flex flex-col gap-6">
        {/* Header */}
        <div className="border-b border-[#2A2F38] pb-4 mb-4">
          <h1 className="font-serif text-3xl md:text-4xl text-[#dde4e1]">
            Define Your Objective.
          </h1>
          <p className="font-mono text-sm text-[#bbcac5] mt-2 uppercase tracking-wide">
            Select primary model target
          </p>
        </div>

        {/* Grid of Goal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[1px] bg-[#2A2F38] border border-[#2A2F38] p-[1px]">
          {goals.map((g) => (
            <GoalCard
              key={g.title}
              title={g.title}
              amountRange={g.range}
              isSelected={selectedGoal === g.title}
              onClick={() => handleSelectGoal(g)}
            />
          ))}
        </div>

        {/* Configuration Parameters Section */}
        <div className="mt-8 flex flex-col">
          <h2 className="font-mono text-sm uppercase text-[#bbcac5] mb-4 border-b border-[#2A2F38] pb-2">
            CONFIGURATION PARAMETERS
          </h2>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2A2F38]">
                  <th className="font-label-caps text-[11px] text-[#bbcac5] py-2 pr-4 font-normal">
                    PARAMETER
                  </th>
                  <th className="font-label-caps text-[11px] text-[#bbcac5] py-2 px-4 text-right font-normal w-1/4">
                    TARGET AMOUNT (₹)
                  </th>
                  <th className="font-label-caps text-[11px] text-[#bbcac5] py-2 px-4 text-right font-normal w-1/4">
                    TARGET DATE
                  </th>
                  <th className="font-label-caps text-[11px] text-[#bbcac5] py-2 px-4 text-right font-normal w-1/4">
                    CURRENT SAVINGS (₹)
                  </th>
                  <th className="font-label-caps text-[11px] text-[#bbcac5] py-2 pl-4 text-right font-normal w-1/4">
                    MONTHLY CONTRIB (₹)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="group hover:bg-[#141920] transition-colors">
                  <td className="font-mono text-sm text-[#dde4e1] py-4 pr-4 border-b border-[#2A2F38] whitespace-nowrap">
                    Model Alpha ({selectedGoal})
                  </td>
                  <td className="py-4 px-4 border-b border-[#2A2F38]">
                    <div className="flex items-center justify-end relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#2A2F38] text-right font-mono text-sm text-[#5EEAD4] focus:ring-0 focus:border-[#5EEAD4] p-1"
                        type="text"
                        value={rawTargetAmount}
                        onChange={(e) => {
                          setRawTargetAmount(e.target.value)
                          const parsed = parseCurrencyInput(e.target.value, true)
                          if (parsed > 0) setGoalData({ targetAmount: parsed })
                        }}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4 border-b border-[#2A2F38]">
                    <div className="flex items-center justify-end relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#2A2F38] text-right font-mono text-sm text-[#dde4e1] focus:ring-0 focus:border-[#5EEAD4] p-1 [color-scheme:dark]"
                        type="date"
                        value={targetDate}
                        onChange={(e) => setGoalData({ targetDate: e.target.value })}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4 border-b border-[#2A2F38]">
                    <div className="flex items-center justify-end relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#2A2F38] text-right font-mono text-sm text-[#dde4e1] focus:ring-0 focus:border-[#5EEAD4] p-1"
                        type="text"
                        value={rawCurrentSavings}
                        onChange={(e) => {
                          setRawCurrentSavings(e.target.value)
                          const parsed = parseCurrencyInput(e.target.value, false)
                          if (parsed >= 0) setGoalData({ currentSavings: parsed })
                        }}
                      />
                    </div>
                  </td>
                  <td className="py-4 pl-4 border-b border-[#2A2F38]">
                    <div className="flex items-center justify-end relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#2A2F38] text-right font-mono text-sm text-[#dde4e1] focus:ring-0 focus:border-[#5EEAD4] p-1"
                        type="text"
                        value={rawMonthlyContrib}
                        onChange={(e) => {
                          setRawMonthlyContrib(e.target.value)
                          const parsed = parseCurrencyInput(e.target.value, false)
                          if (parsed >= 0) setGoalData({ monthlyContribution: parsed })
                        }}
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Action Area */}
          <div className="mt-8 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => {
                resetStore()
                setRawTargetAmount("5000000")
                setRawCurrentSavings("1200000")
                setRawMonthlyContrib("30000")
              }}
              className="bg-transparent border border-[#2A2F38] text-[#E8EAED] px-6 py-2 font-mono text-sm uppercase hover:border-[#dde4e1] transition-colors"
            >
              Reset
            </button>
            <button
              type="button"
              disabled={createGoalMutation.isPending}
              onClick={handleExecute}
              className="bg-[#5EEAD4] text-[#0B0E11] px-6 py-2 font-mono text-sm uppercase hover:bg-[#6ef9e2] transition-colors flex items-center space-x-2 font-semibold disabled:opacity-50"
            >
              {createGoalMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Goal...</span>
                </>
              ) : (
                <>
                  <span>Next: Risk Test</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      <Footer minimal />
    </div>
  )
}
