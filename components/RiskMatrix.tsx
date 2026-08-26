'use client'

import React from 'react'

export const RiskMatrix: React.FC = () => {
  const impacts = ['Negligible', 'Marginal', 'Critical', 'Catastrophic']
  const probabilities = ['Certain', 'Likely', 'Possible', 'Rare']

  // Grid item details
  const gridCells = [
    // Row 1 (Certain)
    { num: 1 },
    { num: 2 },
    { num: 3, amber: true, bg: 'bg-[#F59E0B]/5', dot: 'bg-[#F59E0B]' },
    { num: 4, amber: true, bg: 'bg-[#F59E0B]/10' },

    // Row 2 (Likely)
    { num: 5, teal: true, bg: 'bg-[#5EEAD4]/5' },
    { num: 6 },
    { num: 7 },
    { num: 8, amber: true, bg: 'bg-[#F59E0B]/10' },

    // Row 3 (Possible)
    { num: 9 },
    { num: 10, teal: true, bg: 'bg-[#5EEAD4]/5', dot: 'bg-[#5EEAD4]' },
    { num: 11 },
    { num: 12 },

    // Row 4 (Rare)
    { num: 13 },
    { num: 14 },
    { num: 15 },
    { num: 16, red: true, bg: 'bg-red-500/10' },
  ]

  return (
    <section className="bg-[#141920] col-span-1 lg:col-span-12 flex flex-col border border-[#2A2F38]">
      <div className="p-4 border-b border-[#2A2F38] flex justify-between items-center">
        <h3 className="font-label-caps text-[11px] text-[#dde4e1] uppercase tracking-widest">
          Risk Topography Matrix
        </h3>
        <span className="font-label-caps text-[11px] text-[#bbcac5]">
          PROBABILITY VS IMPACT
        </span>
      </div>
      <div className="p-6 overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-5 gap-[1px] bg-[#2A2F38] border border-[#2A2F38]">
            {/* Header Row */}
            <div className="bg-[#0B0E11] p-2 flex items-center justify-center font-label-caps text-[10px] text-[#bbcac5]">
              Impact →
            </div>
            {impacts.map((imp) => (
              <div
                key={imp}
                className="bg-[#0B0E11] p-2 flex items-center justify-center font-label-caps text-[11px] text-[#bbcac5]"
              >
                {imp}
              </div>
            ))}

            {/* Grid Cells grouped by 4 items per row */}
            {probabilities.map((prob, rIdx) => (
              <React.Fragment key={prob}>
                <div className="bg-[#0B0E11] p-2 flex items-center justify-end pr-4 font-label-caps text-[11px] text-[#bbcac5]">
                  {prob}
                </div>
                {gridCells.slice(rIdx * 4, rIdx * 4 + 4).map((cell) => {
                  let borderHover = 'hover:border-[#bbcac5]'
                  let textColor = 'text-[#bbcac5]'

                  if (cell.amber) {
                    borderHover = 'hover:border-[#F59E0B]'
                    textColor = 'text-[#F59E0B]'
                  } else if (cell.teal) {
                    borderHover = 'hover:border-[#5EEAD4]'
                    textColor = 'text-[#5EEAD4]'
                  } else if (cell.red) {
                    borderHover = 'hover:border-red-400'
                    textColor = 'text-red-400'
                  }

                  return (
                    <div
                      key={cell.num}
                      className={`bg-[#141920] h-16 relative hover:bg-[#2A2F38]/50 transition-colors cursor-pointer group border border-transparent ${borderHover}`}
                    >
                      {cell.bg && <div className={`absolute inset-0 ${cell.bg}`} />}
                      <div
                        className={`absolute top-1 right-1 font-mono text-[9px] ${textColor}`}
                      >
                        {cell.num}
                      </div>
                      {cell.dot && (
                        <div
                          className={`absolute bottom-2 left-2 w-2 h-2 ${cell.dot}`}
                        />
                      )}
                    </div>
                  )
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
