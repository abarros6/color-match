import chroma from 'chroma-js'
import type { HSL } from './color'

export function calculateScore(c1: HSL, c2: HSL): number {
  const color1 = chroma.hsl(c1.h, c1.s / 100, c1.l / 100)
  const color2 = chroma.hsl(c2.h, c2.s / 100, c2.l / 100)
  const deltaE = chroma.deltaE(color1, color2)
  const score = Math.round(100 * Math.exp(-deltaE / 10))
  return Math.max(0, Math.min(100, score))
}

export function feedbackMessage(score: number): string {
  if (score >= 95) return 'Perfect.'
  if (score >= 85) return 'Very close.'
  if (score >= 70) return 'Solid.'
  if (score >= 50) return 'Not bad.'
  return 'Way off.'
}
