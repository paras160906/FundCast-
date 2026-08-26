'use client'

import React, { useEffect, useState } from 'react'
import { animate, useMotionValue, useReducedMotion } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  format?: 'currency' | 'percent' | 'number'
  decimals?: number
  className?: string
}

const formatCurrencyLakhs = (val: number) => {
  if (val >= 10000000) {
    return `₹${(val / 10000000).toFixed(1)}Cr`
  }
  if (val >= 100000) {
    return `₹${(val / 100000).toFixed(1)}L`
  }
  return `₹${Math.round(val).toLocaleString()}`
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  format = 'number',
  decimals = 0,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion()
  const motionVal = useMotionValue(value)
  const [displayVal, setDisplayVal] = useState<number>(value)

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayVal(value)
      return
    }

    const controls = animate(motionVal, value, {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1], // Precise instrument ease-out
      onUpdate: (latest) => {
        setDisplayVal(latest)
      },
    })

    return () => controls.stop()
  }, [value, motionVal, shouldReduceMotion])

  const renderText = () => {
    if (format === 'currency') {
      return formatCurrencyLakhs(displayVal)
    }
    if (format === 'percent') {
      return `${displayVal.toFixed(decimals)}%`
    }
    return displayVal.toFixed(decimals)
  }

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {renderText()}
    </span>
  )
}
