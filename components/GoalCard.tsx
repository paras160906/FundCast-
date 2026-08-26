'use client'

import React from 'react'
import { CheckCircle2 } from 'lucide-react'

interface GoalCardProps {
  title: string
  amountRange: string
  isSelected?: boolean
  onClick?: () => void
  className?: string
}

export const GoalCard: React.FC<GoalCardProps> = ({
  title,
  amountRange,
  isSelected = false,
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-24 p-4 flex flex-col justify-center items-start border transition-colors text-left relative focus:outline-none focus:ring-1 focus:ring-[#5EEAD4] ${
        isSelected
          ? 'bg-[#141920] border-[#5EEAD4]'
          : 'bg-[#141920] border-[#2A2F38] hover:border-[#5EEAD4] group'
      } ${className}`}
    >
      {isSelected && (
        <div className="absolute top-2 right-2">
          <CheckCircle2 className="w-4 h-4 text-[#5EEAD4] fill-[#5EEAD4]/20" />
        </div>
      )}
      <span
        className={`font-body-lg text-[16px] transition-colors ${
          isSelected
            ? 'text-[#5EEAD4] font-medium'
            : 'text-[#dde4e1] group-hover:text-[#5EEAD4]'
        }`}
      >
        {title}
      </span>
      <span
        className={`font-label-caps text-[11px] uppercase tracking-wider mt-1 ${
          isSelected ? 'text-[#4ddcc6]' : 'text-[#bbcac5]'
        }`}
      >
        {amountRange}
      </span>
    </button>
  )
}
