import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseCurrencyInput(val: string | number, isTargetContext: boolean = false): number {
  if (typeof val === 'number') {
    if (isNaN(val) || val <= 0) return 0
    // If target context and user passed e.g. 50 or 50.5 (representing Lakhs), convert to full rupees
    if (isTargetContext && val < 500) {
      return Math.round(val * 100000)
    }
    return Math.round(val)
  }

  if (!val) return 0
  const clean = val.trim().replace(/₹/g, '').replace(/Rs\.?/gi, '').replace(/\s+/g, '')

  // Lakhs (e.g. 52.4L, 50L, 50lakhs)
  if (/l(akh)?s?$/i.test(clean)) {
    const num = parseFloat(clean.replace(/l(akh)?s?$/i, ''))
    return isNaN(num) ? 0 : Math.round(num * 100000)
  }
  // Crores (e.g. 1.5Cr, 2cr, 2crores)
  if (/cr(ore)?s?$/i.test(clean)) {
    const num = parseFloat(clean.replace(/cr(ore)?s?$/i, ''))
    return isNaN(num) ? 0 : Math.round(num * 10000000)
  }
  // Thousands (e.g. 50k, 500k)
  if (/k$/i.test(clean)) {
    const num = parseFloat(clean.replace(/k$/i, ''))
    return isNaN(num) ? 0 : Math.round(num * 1000)
  }

  // Remove commas (e.g. "50,00,000" -> 5000000)
  const numOnly = clean.replace(/,/g, '')
  const parsed = parseFloat(numOnly)
  if (isNaN(parsed) || parsed <= 0) return 0

  // If in target context and parsed number is small (e.g. 50, 50.23, or 52), interpret as Lakhs
  if (isTargetContext && parsed < 500) {
    return Math.round(parsed * 100000)
  }

  return Math.round(parsed)
}
