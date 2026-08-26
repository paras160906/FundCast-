'use client'

import React from 'react'

interface ScenarioCardProps {
  scenarioId: string
  probability: number | string
  impactFactor?: number | string
  stochasticVar?: number | string
  variant?: 'table-row' | 'card' | 'stress-toggle'
  isStressed?: boolean
  isSelected?: boolean
  onClick?: () => void
  label?: string
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  scenarioId,
  probability,
  impactFactor,
  stochasticVar,
  variant = 'card',
  isStressed = false,
  isSelected = false,
  onClick,
  label,
}) => {
  if (variant === 'table-row') {
    const isAmber = isStressed || (typeof probability === 'number' && probability < 0.5) || (typeof impactFactor === 'number' && impactFactor < 0)
    return (
      <tr
        onClick={onClick}
        className="border-b border-[#2A2F38] hover:bg-[#2A2F38]/30 transition-colors cursor-pointer"
      >
        <td className="p-3 text-[#dde4e1] font-mono text-[13px]">{scenarioId}</td>
        <td className={`p-3 text-right font-mono text-[13px] tabular-nums ${isAmber ? 'text-[#F59E0B]' : 'text-[#5EEAD4]'}`}>
          {typeof probability === 'number' ? probability.toFixed(2) : probability}
        </td>
        {impactFactor !== undefined && (
          <td className={`p-3 text-right font-mono text-[13px] tabular-nums ${typeof impactFactor === 'number' && impactFactor < 0 ? 'text-[#F59E0B]' : 'text-[#dde4e1]'}`}>
            {typeof impactFactor === 'number' ? (impactFactor > 0 ? `+${impactFactor.toFixed(2)}` : impactFactor.toFixed(2)) : impactFactor}
          </td>
        )}
        {stochasticVar !== undefined && (
          <td className="p-3 text-right font-mono text-[13px] tabular-nums text-[#bbcac5]">
            {typeof stochasticVar === 'number' ? stochasticVar.toFixed(3) : stochasticVar}
          </td>
        )}
      </tr>
    )
  }

  if (variant === 'stress-toggle') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`font-mono text-sm tracking-wide transition-colors pb-1 ${
          isSelected
            ? 'text-[#F59E0B] font-bold border-b border-[#F59E0B]'
            : 'text-[#bbcac5] hover:text-[#dde4e1]'
        }`}
      >
        {scenarioId}
      </button>
    )
  }

  // Default 'card' variant (like P90 / P50 / P10 outcome cards)
  return (
    <div
      onClick={onClick}
      className={`pt-4 border-t border-[#2A2F38] flex flex-col gap-2 relative ${
        isSelected ? 'border-[#5EEAD4]' : ''
      }`}
    >
      {isSelected && (
        <div className="absolute top-0 left-0 w-2 h-2 bg-[#5EEAD4] -mt-[4px] -ml-[4px] rounded-full" />
      )}
      <h3 className={`font-mono text-xs tracking-widest uppercase ${isSelected ? 'text-[#5EEAD4]' : 'text-[#7A8290]'}`}>
        {label || scenarioId}
      </h3>
      <p className={`font-serif text-4xl ${isSelected ? 'text-[#5EEAD4]' : 'text-[#E8EAED]'}`}>
        {probability}
      </p>
    </div>
  )
}
