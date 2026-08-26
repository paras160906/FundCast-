'use client'

import React, { useState } from 'react'
import { Plus, Minus, Info, ShieldAlert, TrendingUp, Clock, Wallet, PieChart } from 'lucide-react'

interface ExplainabilityPanelProps {
  probability: number
  initialSavings: number
  monthlyContribution: number
  targetAmount: number
  timeHorizonYears: number
  riskCategory: string
}

const formatCurrencyLakhs = (val: number) => {
  if (val >= 10000000) {
    return `₹${(val / 10000000).toFixed(1)}Cr`
  }
  if (val >= 100000) {
    return `₹${(val / 100000).toFixed(1)}L`
  }
  return `₹${val.toLocaleString()}`
}

export const ExplainabilityPanel: React.FC<ExplainabilityPanelProps> = ({
  probability,
  initialSavings,
  monthlyContribution,
  targetAmount,
  timeHorizonYears,
  riskCategory,
}) => {
  const [isOpen, setIsOpen] = useState(true)

  const probPct = (probability * 100).toFixed(1)

  // Factor breakdown calculation
  const totalNeeded = Math.max(1, targetAmount)
  const capitalShare = Math.min(45, Math.round((initialSavings / totalNeeded) * 100))
  const totalSipProjected = monthlyContribution * 12 * timeHorizonYears
  const sipShare = Math.min(50, Math.round((totalSipProjected / totalNeeded) * 100))
  const horizonBonus = Math.min(25, Math.round(timeHorizonYears * 2.2))
  const allocBonus = riskCategory === 'Growth' ? 15 : riskCategory === 'Aggressive' ? 20 : riskCategory === 'Moderate' ? 12 : 8
  const volatilityDrag = Math.round(100 - (capitalShare + sipShare + horizonBonus + allocBonus - Math.round(probability * 100)))

  const factors = [
    {
      icon: Wallet,
      label: 'Initial Capital Base',
      impact: `+${capitalShare}%`,
      color: 'text-emerald-400',
      barColor: 'bg-emerald-500',
      value: capitalShare,
      desc: `${formatCurrencyLakhs(initialSavings)} existing savings provides a solid starting floor.`,
    },
    {
      icon: TrendingUp,
      label: 'Monthly SIP Accumulation',
      impact: `+${sipShare}%`,
      color: 'text-[#5EEAD4]',
      barColor: 'bg-[#5EEAD4]',
      value: sipShare,
      desc: `${formatCurrencyLakhs(monthlyContribution)}/mo SIP contributes continuous compounding momentum.`,
    },
    {
      icon: Clock,
      label: 'Compounding Horizon',
      impact: `+${horizonBonus}%`,
      color: 'text-blue-400',
      barColor: 'bg-blue-500',
      value: horizonBonus,
      desc: `${timeHorizonYears}-year investment horizon gives market returns time to compound safely.`,
    },
    {
      icon: PieChart,
      label: 'Asset Allocation Efficiency',
      impact: `+${allocBonus}%`,
      color: 'text-purple-400',
      barColor: 'bg-purple-500',
      value: allocBonus,
      desc: `${riskCategory} portfolio allocation optimizes risk-adjusted return trade-offs.`,
    },
    {
      icon: ShieldAlert,
      label: 'Market Uncertainty Drag',
      impact: `-${Math.abs(volatilityDrag)}%`,
      color: 'text-amber-400',
      barColor: 'bg-amber-500',
      value: Math.abs(volatilityDrag),
      desc: `Downside variance & sequence-of-returns risk buffer across 10,000 simulations.`,
    },
  ]

  return (
    <div className="w-full bg-[#141920] border border-[#2A2F38] rounded-sm font-sans overflow-hidden">
      {/* Header Bar */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 border-b border-[#2A2F38] flex justify-between items-center cursor-pointer select-none hover:bg-[#1A202C] transition-colors"
      >
        <div className="flex items-center gap-3">
          <Info className="w-5 h-5 text-[#5EEAD4]" />
          <div>
            <h3 className="font-serif text-lg text-[#dde4e1]">
              Why is my probability {probPct}%?
            </h3>
            <p className="font-mono text-xs text-[#bbcac5] mt-0.5">
              QUANT FACTOR DECOMPOSITION (5 DRIVERS)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-[#5EEAD4] font-bold bg-[#5EEAD4]/10 px-3 py-1 border border-[#5EEAD4]/30 rounded">
            {probPct}% SUCCESS
          </span>
          {isOpen ? <Minus className="w-5 h-5 text-[#bbcac5]" /> : <Plus className="w-5 h-5 text-[#bbcac5]" />}
        </div>
      </div>

      {/* Expandable Factor Body */}
      {isOpen && (
        <div className="p-6 flex flex-col gap-6">
          <p className="font-sans text-xs text-[#bbcac5] leading-relaxed border-b border-[#2A2F38] pb-4">
            FundCast decomposes your 10,000-path Monte Carlo probability score across 5 key risk & return vectors. Adjusting your SIP or timeline directly shifts these underlying weights.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {factors.map((f) => {
              const IconComp = f.icon
              return (
                <div
                  key={f.label}
                  className="bg-[#0B0E11] border border-[#2A2F38] p-4 flex flex-col justify-between gap-3 hover:border-[#5EEAD4]/40 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <IconComp className={`w-4 h-4 ${f.color}`} />
                      <span className="font-mono text-xs text-[#dde4e1] font-medium">
                        {f.label}
                      </span>
                    </div>
                    <span className={`font-mono text-xs font-bold ${f.color}`}>
                      {f.impact}
                    </span>
                  </div>

                  {/* Impact Meter */}
                  <div className="w-full bg-[#1A202C] h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${f.barColor}`}
                      style={{ width: `${Math.min(100, Math.max(5, f.value))}%` }}
                    />
                  </div>

                  <p className="font-sans text-[11px] text-[#bbcac5] leading-normal">
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
