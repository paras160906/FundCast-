'use client'

import React from 'react'

interface ProbabilityGaugeProps {
  value: number | string // e.g. 84 or 0.842 or "84%"
  label?: string
  confidence?: string
  variance?: string
  goalText?: string
  status?: 'optimal' | 'warning' | 'normal'
  size?: 'sm' | 'md' | 'lg' | 'hero'
  className?: string
}

export const ProbabilityGauge: React.FC<ProbabilityGaugeProps> = ({
  value,
  label = 'Systemic Stability Coefficient',
  confidence = '95%',
  variance = '±0.012',
  goalText,
  status = 'optimal',
  size = 'hero',
  className = '',
}) => {
  const isAmber = status === 'warning'
  const textColor = isAmber ? 'text-[#F59E0B]' : 'text-[#5EEAD4]'
  const borderColor = isAmber ? 'border-[#F59E0B]' : 'border-[#2A2F38]'

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <span className="font-label-caps text-[11px] text-[#bbcac5] uppercase tracking-widest">
          {label}
        </span>
      )}

      <div className="flex items-baseline gap-2">
        <span
          className={`font-serif tabular-data ${textColor} ${
            size === 'hero'
              ? 'text-6xl md:text-8xl leading-none'
              : size === 'lg'
              ? 'text-5xl md:text-6xl'
              : size === 'md'
              ? 'text-4xl'
              : 'text-2xl'
          }`}
        >
          {typeof value === 'number' && value <= 1 ? (value * 100).toFixed(1) + '%' : value}
        </span>
        {goalText && (
          <span className="font-mono text-xs text-[#7A8290] uppercase ml-4">
            GOAL: {goalText}
          </span>
        )}
      </div>

      {(confidence || variance) && (
        <div className="flex gap-4 mt-2">
          {confidence && (
            <span className={`px-2 py-1 border ${borderColor} text-[#bbcac5] font-label-caps text-[10px] uppercase rounded-sm`}>
              Confidence: {confidence}
            </span>
          )}
          {variance && (
            <span className={`px-2 py-1 border ${borderColor} text-[#bbcac5] font-label-caps text-[10px] uppercase rounded-sm`}>
              Variance: {variance}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
