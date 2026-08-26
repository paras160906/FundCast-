import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0E11',
        surface: '#141920',
        'surface-dark': '#0B0E11',
        'surface-card': '#141920',
        'surface-container-low': '#161d1b',
        'surface-container': '#1a211f',
        'surface-container-high': '#252b2a',
        'surface-container-highest': '#2f3634',
        border: '#2A2F38',
        'outline-variant': '#3c4946',
        outline: '#859490',
        teal: {
          DEFAULT: '#5EEAD4',
          bright: '#b5fff0',
          dim: '#4ddcc6',
          dark: '#005047',
        },
        amber: {
          DEFAULT: '#F59E0B',
          bright: '#ffb95f',
          light: '#FCD34D',
          dark: '#5b3800',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#93000a',
        },
        'on-surface': '#dde4e1',
        'on-surface-variant': '#bbcac5',
        'text-main': '#E8EAED',
        'text-muted': '#7A8290',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'Inter', 'sans-serif'],
        serif: ['"Newsreader"', 'serif'],
        mono: ['"IBM Plex Mono"', 'Space Mono', 'monospace'],
      },
      fontSize: {
        'label-caps': ['11px', { lineHeight: '1', letterSpacing: '0.08em', fontWeight: '600' }],
        'data-mono': ['14px', { lineHeight: '1', fontWeight: '500' }],
        'body-md': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-lg': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'headline-sm': ['20px', { lineHeight: '1.4', fontWeight: '500' }],
        'headline-lg': ['32px', { lineHeight: '1.2', fontWeight: '400' }],
        'hero-num': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '400' }],
      },
      spacing: {
        unit: '4px',
        gutter: '1px',
        'element-gap': '12px',
        'module-margin': '20px',
        'container-padding': '24px',
      },
      borderWidth: {
        '1': '1px',
      },
    },
  },
  plugins: [],
}

export default config
