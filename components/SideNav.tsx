'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Terminal, BarChart2, Grid, History, Sliders } from 'lucide-react'

export const SideNav: React.FC = () => {
  const pathname = usePathname()

  const links = [
    { label: 'TERMINAL', icon: Terminal, href: '/loading-demo' },
    { label: 'PROBABILITY', icon: BarChart2, href: '/dashboard' },
    { label: 'RISK_MATRIX', icon: Grid, href: '/simulator' },
    { label: 'BACKTEST', icon: History, href: '/results' },
    { label: 'SETTINGS', icon: Sliders, href: '/goal-creation' },
  ]

  return (
    <aside className="hidden md:flex flex-col border-r border-[#2A2F38] bg-[#090f0e] h-full w-64 shrink-0 z-40">
      <div className="p-4 border-b border-[#2A2F38]">
        <div className="font-serif text-xl text-[#b5fff0] mb-1 font-bold">STRAT_OS</div>
        <div className="font-mono text-[#bbcac5] text-[10px]">v4.2.0-stable</div>
        <div className="mt-2 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#bbcac5]" />
          <span className="font-label-caps text-[11px] text-[#bbcac5]">System Operator</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-1">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 transition-all duration-75 font-label-caps text-[11px] tracking-widest uppercase ${
                isActive
                  ? 'bg-[#252b2a] text-[#5EEAD4] border-l-2 border-[#5EEAD4] bg-[#5EEAD4]/10'
                  : 'text-[#bbcac5] hover:bg-[#1a211f] hover:text-[#dde4e1]'
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-[#2A2F38]">
        <Link
          href="/simulator"
          className="block w-full bg-[#5EEAD4] text-[#0B0E11] font-label-caps text-[11px] text-center py-2 px-4 uppercase tracking-widest hover:bg-[#6ef9e2] transition-colors rounded-none font-semibold"
        >
          INIT_CALC
        </Link>
      </div>
    </aside>
  )
}
