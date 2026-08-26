import React from 'react'

interface FooterProps {
  minimal?: boolean
}

export const Footer: React.FC<FooterProps> = ({ minimal = false }) => {
  return (
    <footer className="w-full border-t border-[#2A2F38] bg-[#0B0E11] text-[#bbcac5] py-8 px-6 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {!minimal && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs border-b border-[#2A2F38] pb-6">
            <div>
              <span className="font-mono text-sm text-[#dde4e1] font-bold block mb-2">
                FundCast
              </span>
              <p className="text-[#bbcac5]">
                Quant-Precision Probability Instrument for wealth projection & Monte Carlo modeling.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-[#dde4e1] font-semibold block mb-2">
                MODELS
              </span>
              <ul className="flex flex-col gap-1 font-mono text-[11px] text-[#bbcac5]">
                <li>Vectorized Monte Carlo</li>
                <li>Glidepath De-risking</li>
                <li>Asset Allocation Matrix</li>
              </ul>
            </div>
            <div>
              <span className="font-mono text-xs text-[#dde4e1] font-semibold block mb-2">
                STRESS TESTS
              </span>
              <ul className="flex flex-col gap-1 font-mono text-[11px] text-[#bbcac5]">
                <li>2008 Market Crash</li>
                <li>Recessionary Shock</li>
                <li>High Inflation Environment</li>
              </ul>
            </div>
            <div>
              <span className="font-mono text-xs text-[#dde4e1] font-semibold block mb-2">
                RESOURCES
              </span>
              <ul className="flex flex-col gap-1 font-mono text-[11px] text-[#bbcac5]">
                <li>FastAPI Backend API</li>
                <li>Next.js 14 App Router</li>
                <li>SQLAlchemy & Alembic</li>
              </ul>
            </div>
          </div>
        )}

        {/* Spec §21 Legal Disclaimer */}
        <div className="bg-[#141920] border border-[#2A2F38] p-4 text-[11px] text-[#bbcac5] leading-relaxed font-sans">
          <span className="font-mono text-xs text-[#5EEAD4] font-bold block mb-1">
            LEGAL DISCLAIMER (§21 SPECIFICATION)
          </span>
          FundCast is a financial modeling instrument for educational and illustrative purposes only. Projections are probabilistic Monte Carlo simulations based on historical data and user assumptions, not guaranteed future outcomes. Past performance is no indicator of future market returns.
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-[#bbcac5]">
          <span>© 2026 FundCast Instrument. All rights reserved.</span>
          <span className="mt-2 sm:mt-0">Precision Core Engine v1.0.0</span>
        </div>
      </div>
    </footer>
  )
}
