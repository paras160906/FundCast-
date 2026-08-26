import type { Metadata } from 'next'
import Providers from '@/app/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'FundCast - Precision Probability Instruments',
  description:
    'Quant-Precision Probability Instrument for wealth projection, Monte Carlo scenario matrix modeling, and stress testing.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0B0E11] text-[#dde4e1] font-sans antialiased selection:bg-[#5EEAD4] selection:text-[#0B0E11]">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
