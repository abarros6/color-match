import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import type { HSL } from '../lib/color'

type Channel = 'h' | 's' | 'l'

type SliderProps = {
  label: string
  channel: Channel
  min: number
  max: number
  value: number
  hsl: HSL
  onChange: (v: number) => void
}

function trackGradient(channel: Channel, hsl: HSL): string {
  if (channel === 'h') {
    const stops: string[] = []
    for (let h = 0; h <= 360; h += 30) {
      stops.push(`hsl(${h}, ${hsl.s}%, ${hsl.l}%) ${(h / 360) * 100}%`)
    }
    return `linear-gradient(to right, ${stops.join(', ')})`
  }
  if (channel === 's') {
    return `linear-gradient(to right,
      hsl(${hsl.h}, 0%, ${hsl.l}%),
      hsl(${hsl.h}, 100%, ${hsl.l}%))`
  }
  // lightness
  return `linear-gradient(to right,
    hsl(${hsl.h}, ${hsl.s}%, 0%),
    hsl(${hsl.h}, ${hsl.s}%, 50%),
    hsl(${hsl.h}, ${hsl.s}%, 100%))`
}

function Slider({ label, channel, min, max, value, hsl, onChange }: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const pct = ((value - min) / (max - min)) * 100

  const setFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const raw = (clientX - rect.left) / rect.width
      const clamped = Math.max(0, Math.min(1, raw))
      onChange(min + clamped * (max - min))
    },
    [min, max, onChange],
  )

  useEffect(() => {
    if (!dragging) return
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX
      setFromClientX(x)
    }
    const handleUp = () => setDragging(false)
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('touchmove', handleMove, { passive: false })
    window.addEventListener('touchend', handleUp)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('touchmove', handleMove)
      window.removeEventListener('touchend', handleUp)
    }
  }, [dragging, setFromClientX])

  const startDrag = (clientX: number) => {
    setDragging(true)
    setFromClientX(clientX)
  }

  const suffix = channel === 'h' ? '°' : '%'

  return (
    <div className="w-full select-none">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
          {label}
        </span>
        <span className="text-sm font-mono tabular-nums text-white/80">
          {Math.round(value)}
          {suffix}
        </span>
      </div>

      <div
        ref={trackRef}
        className="relative h-10 rounded-full cursor-pointer touch-none"
        style={{
          background: trackGradient(channel, hsl),
          boxShadow:
            'inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 2px 6px rgba(0,0,0,0.35)',
        }}
        onMouseDown={(e) => startDrag(e.clientX)}
        onTouchStart={(e) => {
          e.preventDefault()
          startDrag(e.touches[0].clientX)
        }}
      >
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 rounded-full bg-white pointer-events-none"
          style={{ left: `calc(${pct}% - 14px)` }}
          animate={{
            width: dragging ? 32 : 28,
            height: dragging ? 32 : 28,
            boxShadow: dragging
              ? '0 6px 16px rgba(0,0,0,0.4), 0 0 0 4px rgba(255,255,255,0.12)'
              : '0 3px 8px rgba(0,0,0,0.3), 0 0 0 2px rgba(255,255,255,0.08)',
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </div>
    </div>
  )
}

export function Sliders() {
  const guess = useGameStore((s) => s.guess)
  const updateGuess = useGameStore((s) => s.updateGuess)

  return (
    <div className="flex flex-col gap-5 w-full">
      <Slider
        label="Hue"
        channel="h"
        min={0}
        max={360}
        value={guess.h}
        hsl={guess}
        onChange={(v) => updateGuess({ h: v })}
      />
      <Slider
        label="Saturation"
        channel="s"
        min={0}
        max={100}
        value={guess.s}
        hsl={guess}
        onChange={(v) => updateGuess({ s: v })}
      />
      <Slider
        label="Lightness"
        channel="l"
        min={0}
        max={100}
        value={guess.l}
        hsl={guess}
        onChange={(v) => updateGuess({ l: v })}
      />
    </div>
  )
}
