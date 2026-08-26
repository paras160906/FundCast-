'use client'

import React from 'react'
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { useReducedMotion } from 'framer-motion'

interface ProbabilityConeChartProps {
  p10: number
  p50: number
  p90: number
  initialSavings: number
  targetAmount: number
  timeHorizonYears: number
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

export const ProbabilityConeChart: React.FC<ProbabilityConeChartProps> = ({
  p10,
  p50,
  p90,
  initialSavings,
  targetAmount,
  timeHorizonYears,
}) => {
  const shouldReduceMotion = useReducedMotion()

  // Generate multi-year interpolation data points for the cone
  const data = []
  const steps = Math.max(2, timeHorizonYears)

  for (let year = 0; year <= timeHorizonYears; year++) {
    const progress = year / timeHorizonYears
    const factor = Math.pow(progress, 1.2)

    // p10 is lower bound (Conservative), p90 is upper bound (Optimistic)
    const currentP10 = initialSavings + (p10 - initialSavings) * factor
    const currentP50 = initialSavings + (p50 - initialSavings) * factor
    const currentP90 = initialSavings + (p90 - initialSavings) * factor

    data.push({
      year: `Yr ${year}`,
      p10: Math.round(currentP10),
      p50: Math.round(currentP50),
      p90: Math.round(currentP90),
      band: [Math.round(currentP10), Math.round(currentP90)],
    })
  }

  // Animation duration: 900ms initial or 0ms if reduced motion
  const animDuration = shouldReduceMotion ? 0 : 900

  return (
    <div className="w-full h-full min-h-[320px] relative font-mono">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="coneGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5EEAD4" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#5EEAD4" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="year"
            stroke="#7A8290"
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: '#2A2F38' }}
          />

          <YAxis
            stroke="#7A8290"
            fontSize={11}
            tickFormatter={formatCurrencyLakhs}
            tickLine={false}
            axisLine={{ stroke: '#2A2F38' }}
          />

          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload
                return (
                  <div className="bg-[#141920] border border-[#2A2F38] p-3 text-xs shadow-xl rounded-sm font-mono">
                    <div className="text-[#5EEAD4] font-bold mb-2 uppercase">{label}</div>
                    <div className="flex justify-between gap-4 text-[#E8EAED] mb-1">
                      <span className="text-[#7A8290]">Conservative (P10):</span>
                      <span className="font-bold">{formatCurrencyLakhs(item.p10)}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-[#5EEAD4] mb-1">
                      <span className="text-[#7A8290]">Expected (P50):</span>
                      <span className="font-bold">{formatCurrencyLakhs(item.p50)}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-[#E8EAED]">
                      <span className="text-[#7A8290]">Optimistic (P90):</span>
                      <span className="font-bold">{formatCurrencyLakhs(item.p90)}</span>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />

          {/* Goal Reference Line */}
          <ReferenceLine
            y={targetAmount}
            stroke="#F59E0B"
            strokeDasharray="4 4"
            label={{
              value: `GOAL: ${formatCurrencyLakhs(targetAmount)}`,
              position: 'top',
              fill: '#F59E0B',
              fontSize: 11,
              fontFamily: 'monospace',
            }}
          />

          {/* P10 - P90 Shaded Probability Area Cone */}
          <Area
            type="monotone"
            dataKey="band"
            stroke="none"
            fill="url(#coneGradient)"
            isAnimationActive={!shouldReduceMotion}
            animationDuration={animDuration}
            animationBegin={shouldReduceMotion ? 0 : 300}
          />

          {/* P50 Median Line */}
          <Line
            type="monotone"
            dataKey="p50"
            stroke="#5EEAD4"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#5EEAD4' }}
            isAnimationActive={!shouldReduceMotion}
            animationDuration={animDuration}
            animationEasing="ease-out"
          />

          {/* P10 Conservative Bottom Line */}
          <Line
            type="monotone"
            dataKey="p10"
            stroke="#7A8290"
            strokeWidth={1}
            strokeDasharray="2 2"
            dot={false}
            isAnimationActive={!shouldReduceMotion}
            animationDuration={animDuration}
            animationEasing="ease-out"
          />

          {/* P90 Optimistic Top Line */}
          <Line
            type="monotone"
            dataKey="p90"
            stroke="#5EEAD4"
            strokeWidth={1}
            strokeDasharray="2 2"
            dot={false}
            isAnimationActive={!shouldReduceMotion}
            animationDuration={animDuration}
            animationEasing="ease-out"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
