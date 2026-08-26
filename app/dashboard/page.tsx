'use client'

import React from 'react'
import { TopNav } from '@/components/TopNav'
import { SideNav } from '@/components/SideNav'
import { ProbabilityGauge } from '@/components/ProbabilityGauge'
import { ScenarioCard } from '@/components/ScenarioCard'
import { RiskMatrix } from '@/components/RiskMatrix'

export default function DashboardPage() {
  const scenarios = [
    { id: 'SCN-A01', prob: 0.92, impact: 1.45, var: 0.034 },
    { id: 'SCN-B14', prob: 0.18, impact: -2.10, var: 0.112, isStressed: true },
    { id: 'SCN-C09', prob: 0.76, impact: 0.98, var: 0.055 },
    { id: 'SCN-X99', prob: 0.04, impact: -4.50, var: 0.420, isStressed: true },
  ]

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0B0E11] text-[#dde4e1]">
      <TopNav title="PRECISION_CORE_V1" version="v4.2" />

      <div className="flex flex-1 overflow-hidden relative">
        <SideNav />

        <main className="flex-1 flex flex-col overflow-y-auto bg-[#0B0E11] p-0 md:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[#2A2F38] border border-[#2A2F38]">
            {/* Hero Section (Spans 8 cols on LG) */}
            <section className="bg-[#141920] col-span-1 lg:col-span-8 p-6 flex flex-col justify-center min-h-[200px]">
              <ProbabilityGauge
                value="0.842"
                label="Systemic Stability Coefficient"
                confidence="95%"
                variance="±0.012"
                size="hero"
              />
            </section>

            {/* Status / Mini Details (Spans 4 cols on LG) */}
            <section className="bg-[#141920] col-span-1 lg:col-span-4 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-caps text-[11px] text-[#bbcac5] uppercase">
                  Model Status
                </span>
                <div className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-[#2A2F38] pb-2">
                  <span className="font-mono text-sm text-[#bbcac5]">Skewness Delta</span>
                  <span className="font-mono text-sm text-[#F59E0B] tabular-nums">-0.14</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#2A2F38] pb-2">
                  <span className="font-mono text-sm text-[#bbcac5]">Kurtosis Ratio</span>
                  <span className="font-mono text-sm text-[#5EEAD4] tabular-nums">1.08</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-[#bbcac5]">Entropy Score</span>
                  <span className="font-mono text-sm text-[#dde4e1] tabular-nums">4.92</span>
                </div>
              </div>
            </section>

            {/* Data Grid / Scenario Matrix Projection (Spans 7 cols) */}
            <section className="bg-[#141920] col-span-1 lg:col-span-7 flex flex-col">
              <div className="p-4 border-b border-[#2A2F38]">
                <h3 className="font-label-caps text-[11px] text-[#dde4e1] uppercase tracking-widest">
                  Scenario Matrix Projection
                </h3>
              </div>
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#2A2F38] bg-[#0B0E11]/50">
                      <th className="p-3 font-label-caps text-[11px] text-[#bbcac5] font-normal uppercase">
                        Scenario ID
                      </th>
                      <th className="p-3 font-label-caps text-[11px] text-[#bbcac5] font-normal uppercase text-right">
                        Probability
                      </th>
                      <th className="p-3 font-label-caps text-[11px] text-[#bbcac5] font-normal uppercase text-right">
                        Impact Factor
                      </th>
                      <th className="p-3 font-label-caps text-[11px] text-[#bbcac5] font-normal uppercase text-right">
                        Stochastic Var
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((s) => (
                      <ScenarioCard
                        key={s.id}
                        variant="table-row"
                        scenarioId={s.id}
                        probability={s.prob}
                        impactFactor={s.impact}
                        stochasticVar={s.var}
                        isStressed={s.isStressed}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Probability Density Distribution Chart Area (Spans 5 cols) */}
            <section className="bg-[#141920] col-span-1 lg:col-span-5 flex flex-col min-h-[240px] relative">
              <div className="p-4 border-b border-[#2A2F38] flex justify-between items-center z-10">
                <h3 className="font-label-caps text-[11px] text-[#dde4e1] uppercase tracking-widest">
                  Density Distribution
                </h3>
                <span className="font-mono text-[11px] text-[#bbcac5]">t-step: 100ms</span>
              </div>
              <div className="flex-1 relative p-4 min-h-[180px]">
                <div className="absolute inset-0 p-4 pt-12 pb-8 pl-12 flex items-end">
                  {/* Y Axis Labels */}
                  <div className="absolute left-2 top-12 bottom-8 flex flex-col justify-between font-mono text-[10px] text-[#bbcac5] text-right w-8">
                    <span>1.0</span>
                    <span>0.5</span>
                    <span>0.0</span>
                  </div>
                  {/* X Axis Labels */}
                  <div className="absolute left-12 right-4 bottom-2 flex justify-between font-mono text-[10px] text-[#bbcac5]">
                    <span>T-0</span>
                    <span>T-1</span>
                    <span>T-2</span>
                    <span>T-3</span>
                  </div>
                  {/* Chart Canvas */}
                  <div className="w-full h-full border-l border-b border-[#2A2F38] relative flex items-end justify-between px-2">
                    {/* Dashed Goal Line at 0.5 */}
                    <div className="absolute w-full top-1/2 border-t border-dashed border-[#bbcac5]/50 left-0 z-0" />
                    {/* Bars */}
                    <div className="w-[10%] h-[20%] bg-[#5EEAD4]/10 border-t border-[#5EEAD4] relative z-10" />
                    <div className="w-[10%] h-[45%] bg-[#5EEAD4]/10 border-t border-[#5EEAD4] relative z-10" />
                    <div className="w-[10%] h-[80%] bg-[#5EEAD4]/10 border-t border-[#5EEAD4] relative z-10" />
                    <div className="w-[10%] h-[95%] bg-[#5EEAD4]/20 border-t border-[#5EEAD4] relative z-10" />
                    <div className="w-[10%] h-[60%] bg-[#5EEAD4]/10 border-t border-[#5EEAD4] relative z-10" />
                    <div className="w-[10%] h-[30%] bg-[#F59E0B]/10 border-t border-[#F59E0B] relative z-10" />
                    <div className="w-[10%] h-[15%] bg-[#F59E0B]/10 border-t border-[#F59E0B] relative z-10" />
                    <div className="w-[10%] h-[5%] bg-[#F59E0B]/20 border-t border-[#F59E0B] relative z-10" />
                  </div>
                </div>
              </div>
            </section>

            {/* Risk Topography Matrix (Spans 12 cols) */}
            <RiskMatrix />
          </div>
        </main>
      </div>
    </div>
  )
}
