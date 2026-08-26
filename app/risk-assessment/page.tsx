'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { useFundCastStore } from '@/lib/store'
import { api } from '@/lib/api'
import { ArrowRight, Loader2 } from 'lucide-react'

export default function RiskAssessmentPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<number>(1)
  const { setRiskData, setGoalData } = useFundCastStore()

  const [q1, setQ1] = useState<string>('Do nothing')
  const [q2, setQ2] = useState<string>('7-15 years')
  const [q3, setQ3] = useState<string>('An acceptable side-effect of growth')

  const questions = [
    {
      step: 1,
      title: 'If your portfolio falls 20% in a year, what would you do?',
      options: ['Sell everything', 'Reduce investments', 'Do nothing', 'Invest more'],
      stateVal: q1,
      setter: setQ1,
    },
    {
      step: 2,
      title: 'What is your primary investment time horizon?',
      options: ['Under 3 years', '3–7 years', '7–15 years', '15+ years'],
      stateVal: q2,
      setter: setQ2,
    },
    {
      step: 3,
      title: 'How do you view short-term market volatility?',
      options: [
        'A threat to be minimized',
        'An acceptable side-effect of growth',
        'An opportunity to buy at lower prices',
      ],
      stateVal: q3,
      setter: setQ3,
    },
  ]

  const riskMutation = useMutation({
    mutationFn: api.submitRiskProfile,
    onSuccess: (data) => {
      setRiskData({
        riskScore: data.score,
        riskCategory: data.category,
      })
      router.push('/loading-demo')
    },
    onError: (err) => {
      console.warn('Backend risk API offline, using client fallback profile:', err)
      setRiskData({ riskScore: 60, riskCategory: 'Moderate' })
      router.push('/loading-demo')
    },
  })

  const currentQ = questions[currentStep - 1]
  const progressPercent = Math.round((currentStep / questions.length) * 100)

  const handleSelectOption = (option: string) => {
    currentQ.setter(option)
    if (currentStep < questions.length) {
      setCurrentStep(currentStep + 1)
    } else {
      // Final question complete submit to API
      riskMutation.mutate({
        q1_answer: q1,
        q2_answer: q2,
        q3_answer: option,
      })
    }
  }

  const handleSkip = () => {
    if (currentStep < questions.length) {
      setCurrentStep(currentStep + 1)
    } else {
      riskMutation.mutate({
        q1_answer: q1,
        q2_answer: q2,
        q3_answer: q3,
      })
    }
  }

  return (
    <div className="bg-[#090f0e] text-[#dde4e1] h-screen w-screen overflow-hidden flex flex-col font-sans selection:bg-[#5EEAD4] selection:text-[#00675b] relative">
      {/* Progress Bar */}
      <div className="w-full h-px bg-[#3c4946] fixed top-0 left-0 z-50">
        <div
          className="h-full bg-[#5EEAD4] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 relative z-10 w-full max-w-2xl mx-auto">
        {/* Header Section */}
        <header className="w-full text-center mb-12">
          <div className="font-mono text-xs text-[#5EEAD4] uppercase tracking-widest mb-3">
            Question {currentStep} of {questions.length}
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#dde4e1] leading-tight">
            {currentQ.title}
          </h1>
        </header>

        {/* Options Section */}
        <div className="w-full flex flex-col gap-3">
          {currentQ.options.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={riskMutation.isPending}
              onClick={() => handleSelectOption(opt)}
              className="w-full bg-transparent border border-[#3c4946] text-[#dde4e1] py-4 px-6 text-left font-sans text-base hover:border-[#5EEAD4] hover:text-[#5EEAD4] transition-colors duration-150 focus:outline-none focus:border-[#5EEAD4] group relative flex items-center justify-between disabled:opacity-50"
            >
              <span>{opt}</span>
              {riskMutation.isPending && currentStep === 3 ? (
                <Loader2 className="w-4 h-4 text-[#5EEAD4] animate-spin" />
              ) : (
                <ArrowRight className="w-4 h-4 text-[#5EEAD4] opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </button>
          ))}
        </div>

        {/* Bottom Controls / Skip */}
        <div className="mt-8 w-full flex justify-between items-center">
          {currentStep > 1 && (
            <button
              type="button"
              disabled={riskMutation.isPending}
              onClick={() => setCurrentStep(currentStep - 1)}
              className="text-[#bbcac5] font-label-caps text-[11px] hover:text-[#5EEAD4] transition-colors uppercase tracking-widest"
            >
              Back
            </button>
          )}
          <button
            type="button"
            disabled={riskMutation.isPending}
            onClick={handleSkip}
            className="text-[#bbcac5] font-label-caps text-[11px] hover:text-[#5EEAD4] transition-colors uppercase tracking-widest ml-auto"
          >
            Skip Question
          </button>
        </div>
      </main>

      {/* Footer Branding */}
      <div className="fixed bottom-4 left-4 opacity-30 pointer-events-none">
        <span className="font-label-caps text-[11px] text-[#dde4e1] tracking-widest uppercase">
          FundCast Instrument
        </span>
      </div>
    </div>
  )
}
