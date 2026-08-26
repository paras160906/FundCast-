'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Download, Settings, User } from 'lucide-react'

interface TopNavProps {
  title?: string
  version?: string
  showSync?: boolean
}

export const TopNav: React.FC<TopNavProps> = ({
  title = 'FundCast',
  version,
  showSync = false,
}) => {
  const pathname = usePathname()

  const navItems = [
    { name: 'Models', href: '/goal-creation' },
    { name: 'Scenarios', href: '/simulator' },
    { name: 'Signals', href: '/dashboard' },
    { name: 'Results', href: '/results' },
    { name: 'Risk Test', href: '/risk-assessment' },
    { name: 'Loading', href: '/loading-demo' },
  ]

  return (
    <header className="bg-[#0e1513] border-b border-[#2A2F38] h-12 w-full px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-6">
        <Link
          href="/"
          className="font-serif text-xl font-bold tracking-tight text-[#b5fff0] uppercase hover:text-[#5EEAD4] transition-colors"
        >
          {title}
        </Link>
        {version && (
          <span className="text-[10px] text-[#7A8290] px-2 py-0.5 bg-[#141920] border border-[#2A2F38] font-mono rounded-sm">
            {version}
          </span>
        )}

        <nav className="hidden md:flex gap-6 h-full items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label-caps text-[11px] uppercase tracking-widest transition-colors h-full flex items-center ${
                  isActive
                    ? 'text-[#5EEAD4] border-b-2 border-[#5EEAD4] font-semibold'
                    : 'text-[#bbcac5] hover:text-[#5EEAD4]'
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-4 text-[#bbcac5]">
        {showSync && (
          <button
            type="button"
            className="px-3 py-1 text-[11px] font-mono border border-[#5EEAD4] text-[#5EEAD4] hover:bg-[#5EEAD4] hover:text-[#0B0E11] transition-colors"
          >
            SYNC
          </button>
        )}
        <button
          type="button"
          aria-label="Download export"
          className="hover:text-[#5EEAD4] transition-colors p-1"
        >
          <Download className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="System Settings"
          className="hover:text-[#5EEAD4] transition-colors p-1"
        >
          <Settings className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="User Account"
          className="hover:text-[#5EEAD4] transition-colors p-1"
        >
          <User className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
