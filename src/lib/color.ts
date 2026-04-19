import chroma from 'chroma-js'

export type HSL = { h: number; s: number; l: number }

export function randomColor(): HSL {
  return {
    h: Math.random() * 360,
    s: 40 + Math.random() * 60,
    l: 30 + Math.random() * 40,
  }
}

export function hslToCss({ h, s, l }: HSL): string {
  return `hsl(${h.toFixed(2)}, ${s.toFixed(2)}%, ${l.toFixed(2)}%)`
}

export function hslToHex({ h, s, l }: HSL): string {
  return chroma.hsl(h, s / 100, l / 100).hex()
}

export function clampHSL(c: HSL): HSL {
  return {
    h: ((c.h % 360) + 360) % 360,
    s: Math.max(0, Math.min(100, c.s)),
    l: Math.max(0, Math.min(100, c.l)),
  }
}
