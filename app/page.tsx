'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { TopNav } from '@/components/TopNav'
import { Footer } from '@/components/Footer'
import { BootupSequence } from '@/components/BootupSequence'

export default function Home() {
  const [showBootup, setShowBootup] = useState<boolean>(false)
  const [isClient, setIsClient] = useState<boolean>(false)

  useEffect(() => {
    setIsClient(true)
    const booted = sessionStorage.getItem('fundcast_booted')
    if (!booted) {
      setShowBootup(true)
    }
  }, [])

  const handleBootupComplete = () => {
    sessionStorage.setItem('fundcast_booted', 'true')
    setShowBootup(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11] text-[#E8EAED]">
      {isClient && showBootup && (
        <BootupSequence onComplete={handleBootupComplete} />
      )}

      <TopNav title="FundCast" />

      {/* Hero Section */}
      <section
        className="relative h-[80vh] min-h-[500px] border-b border-[#2A2F38] bg-cover bg-center flex items-center px-12"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(11, 14, 17, 0.95), rgba(11, 14, 17, 0.6)), url('https://lh3.googleusercontent.com/aida/AP1WRLvnDOwQNN_koc0qIisz-pdXWQ7QOrUU9kqFv13N0ck5Dk7jQbEbt8Yan2lkGOwmVl0eJX_qQSGRQ8AYrPMOpzotUwX9z3MqqIDtVwtbqQxYB6tV8IRujqOcNp5CxlOaN4gNxI1jpngD0K2naop373aym0B2LyFuZ5FGuis50itl0h5O6UnAy0EVMJHUzp3c3WnLHrAFkIB9EhrmyNXqf3vZ9H48wfVlcN_aduIm5M49tRIRDCiDh_wet49r')`,
        }}
      >
        <div className="max-w-[500px]">
          <h1 className="font-serif text-4xl sm:text-5xl mb-4 leading-tight text-[#E8EAED]">
            Stop guessing.<br />
            Start planning probabilistically.
          </h1>
          <p className="text-[#7A8290] mb-8 text-lg font-sans leading-relaxed">
            FundCast turns your financial goal into thousands of possible futures — so you can understand your probability of success before you invest.
          </p>
          <Link
            href="/goal-creation"
            className="inline-block border border-[#5EEAD4] text-[#5EEAD4] px-6 py-3 font-mono text-sm uppercase tracking-wider hover:bg-[#5EEAD4]/10 transition-colors"
          >
            Create Your Goal
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 max-w-7xl mx-auto w-full">
        <div>
          <div className="font-mono text-[#5EEAD4] text-xs mb-4 uppercase tracking-widest font-semibold">
            MONTE CARLO
          </div>
          <p className="text-sm leading-relaxed text-[#7A8290]">
            Simulate thousands of market conditions to find the true mathematical range of your portfolio's performance.
          </p>
        </div>

        <div>
          <div className="font-mono text-[#5EEAD4] text-xs mb-4 uppercase tracking-widest font-semibold">
            GLIDE PATH
          </div>
          <p className="text-sm leading-relaxed text-[#7A8290]">
            Dynamic asset allocation that shifts based on your specific time horizon and shifting probability of success.
          </p>
        </div>

        <div>
          <div className="font-mono text-[#5EEAD4] text-xs mb-4 uppercase tracking-widest font-semibold">
            STRESS TEST
          </div>
          <p className="text-sm leading-relaxed text-[#7A8290]">
            Instantly see how historic market crashes or custom inflation spikes would impact your long-term solvency.
          </p>
        </div>
      </section>

      <Footer minimal />
    </div>
  )
}
