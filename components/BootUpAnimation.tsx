'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const BootUpAnimation: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [show, setShow] = useState<boolean>(true)
  const [progress, setProgress] = useState<number>(0)
  const [bootStep, setBootStep] = useState<number>(0)

  const logs = [
    'STRAT_OS PRECISION CORE BIOS v4.2.0-STABLE',
    '[ OK ] Initializing Monte Carlo Engine (10,000 threads)',
    '[ OK ] Calibrating Stochastic Volatility Cones',
    '[ OK ] Mounting Risk Topography Hardware Interface',
    '[ OK ] Systemic Stability Coefficient Locked: 0.842',
    'ALL SYSTEMS OPTIMAL. LAUNCHING INSTRUMENT...',
  ]

  useEffect(() => {
    // Check if user has already seen boot animation in this session
    const hasBooted = sessionStorage.getItem('fundcast_booted')
    if (hasBooted) {
      setShow(false)
      onComplete?.()
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setShow(false)
            sessionStorage.setItem('fundcast_booted', 'true')
            onComplete?.()
          }, 400)
          return 100
        }
        return prev + 4
      })
    }, 40)

    const stepInterval = setInterval(() => {
      setBootStep((prev) => (prev < logs.length - 1 ? prev + 1 : prev))
    }, 250)

    return () => {
      clearInterval(interval)
      clearInterval(stepInterval)
    }
  }, [logs.length, onComplete])

  if (!show) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#0B0E11] text-[#dde4e1] flex flex-col justify-between p-8 md:p-16 font-mono select-none overflow-hidden"
        >
          {/* Subtle Hairline Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#2A2F38_1px,transparent_1px),linear-gradient(to_bottom,#2A2F38_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

          {/* Top Diagnostics Header */}
          <div className="flex justify-between items-center border-b border-[#2A2F38] pb-4 z-10">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#5EEAD4] animate-pulse" />
              <span className="font-label-caps text-xs text-[#5EEAD4] tracking-widest uppercase">
                STRAT_OS // BOOT SEQUENCE
              </span>
            </div>
            <span className="text-xs text-[#7A8290]">MEM_CHK: 64GB OK</span>
          </div>

          {/* Center Logs */}
          <div className="max-w-3xl my-auto z-10 flex flex-col gap-3 text-sm">
            {logs.slice(0, bootStep + 1).map((log, idx) => (
              <motion.div
                key={log}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={`flex items-center gap-3 ${
                  idx === logs.length - 1
                    ? 'text-[#5EEAD4] font-bold'
                    : log.startsWith('[ OK ]')
                    ? 'text-[#dde4e1]'
                    : 'text-[#bbcac5]'
                }`}
              >
                <span>{log}</span>
              </motion.div>
            ))}
          </div>

          {/* Bottom Progress Bar */}
          <div className="w-full max-w-3xl z-10 flex flex-col gap-2">
            <div className="flex justify-between text-xs text-[#bbcac5] font-mono">
              <span>LOADING MODULES</span>
              <span className="text-[#5EEAD4] tabular-nums">{progress}%</span>
            </div>
            <div className="w-full h-1 bg-[#141920] border border-[#2A2F38] overflow-hidden">
              <motion.div
                className="h-full bg-[#5EEAD4]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
