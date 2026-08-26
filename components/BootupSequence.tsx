'use client'

import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface BootupSequenceProps {
  onComplete: () => void
}

export const BootupSequence: React.FC<BootupSequenceProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<'sweep' | 'morph' | 'wordmark' | 'done'>('sweep')

  useEffect(() => {
    // If reduced motion is enabled, skip instantly
    if (shouldReduceMotion) {
      onComplete()
      return
    }

    // Skip listener on click or keypress
    const handleSkip = () => {
      onComplete()
    }

    window.addEventListener('keydown', handleSkip)
    window.addEventListener('click', handleSkip)

    // Phase 1: Sweep (0 - 600ms)
    const timer1 = setTimeout(() => {
      setPhase('morph')
    }, 600)

    // Phase 2: Morph into probability cone (600ms - 1200ms)
    const timer2 = setTimeout(() => {
      setPhase('wordmark')
    }, 1200)

    // Phase 3: Wordmark fade-in & cut (1200ms - 1500ms)
    const timer3 = setTimeout(() => {
      onComplete()
    }, 1500)

    return () => {
      window.removeEventListener('keydown', handleSkip)
      window.removeEventListener('click', handleSkip)
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onComplete, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B0E11] flex flex-col justify-between p-8 select-none font-sans overflow-hidden">
      {/* Top Left Wordmark Fade-in */}
      <div className="h-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'wordmark' || phase === 'done' ? 1 : 0 }}
          transition={{ duration: 0.2, ease: 'linear' }}
          className="font-serif text-xl text-[#dde4e1] tracking-tight font-medium"
        >
          FundCast
        </motion.div>
      </div>

      {/* Center Oscilloscope Canvas */}
      <div className="relative w-full h-64 flex items-center justify-center">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bootConeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5EEAD4" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#5EEAD4" stopOpacity={0.3} />
            </linearGradient>
          </defs>

          {/* Morphing Area Band (Top/Bottom cone shape) */}
          {phase !== 'sweep' && (
            <motion.path
              d="M 0 150 L 1000 30 L 1000 270 Z"
              fill="url(#bootConeGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          )}

          {/* Oscilloscope Center Line -> Splits into Top P10 & Bottom P90 Cone */}
          {phase === 'sweep' ? (
            /* Thin horizontal teal oscilloscope sweep line */
            <motion.line
              x1="0"
              y1="150"
              x2="1000"
              y2="150"
              stroke="#5EEAD4"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: 'linear' }}
            />
          ) : (
            <>
              {/* Top P10 Line */}
              <motion.path
                d="M 0 150 Q 500 90 1000 30"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />

              {/* Bottom P90 Line */}
              <motion.path
                d="M 0 150 Q 500 210 1000 270"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </>
          )}
        </svg>
      </div>

      {/* Bottom Instrument Annotation */}
      <div className="flex justify-between items-center font-mono text-[10px] text-[#bbcac5] tracking-widest uppercase">
        <span>SYS_POWER_ON // OSCILLOSCOPE_SWEEP</span>
        <span>PRESS ANY KEY TO SKIP</span>
      </div>
    </div>
  )
}
