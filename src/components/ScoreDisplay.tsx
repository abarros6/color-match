import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import { hslToCss } from '../lib/color'
import { feedbackMessage } from '../lib/scoring'

function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const from = 0
    const tick = (t: number) => {
      const elapsed = t - start
      const p = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(from + (target - from) * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

export function ScoreDisplay() {
  const target = useGameStore((s) => s.target)
  const guess = useGameStore((s) => s.guess)
  const score = useGameStore((s) => s.score)
  const playAgain = useGameStore((s) => s.playAgain)
  const display = useCountUp(score)

  const message = feedbackMessage(score)

  return (
    <motion.div
      className="flex flex-col items-center w-full gap-6"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="grid grid-cols-2 gap-3 w-full">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-2 text-center">
            Target
          </div>
          <motion.div
            className="w-full h-36 rounded-3xl"
            style={{
              background: hslToCss(target),
              boxShadow:
                'inset 0 0 0 1px rgba(255,255,255,0.1), 0 12px 40px -18px rgba(0,0,0,0.6)',
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.05, type: 'spring', stiffness: 320, damping: 22 }}
          />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-2 text-center">
            You
          </div>
          <motion.div
            className="w-full h-36 rounded-3xl"
            style={{
              background: hslToCss(guess),
              boxShadow:
                'inset 0 0 0 1px rgba(255,255,255,0.1), 0 12px 40px -18px rgba(0,0,0,0.6)',
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.12, type: 'spring', stiffness: 320, damping: 22 }}
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-1">
        <motion.div
          className="text-7xl md:text-8xl font-extrabold tracking-tight tabular-nums"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          {display}
          <span className="text-3xl md:text-4xl text-white/40 ml-1">%</span>
        </motion.div>
        <motion.div
          className="text-base font-medium text-white/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {message}
        </motion.div>
      </div>

      <motion.button
        onClick={playAgain}
        className="w-full py-4 rounded-2xl font-semibold text-base bg-white text-black"
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        Play again
      </motion.button>
    </motion.div>
  )
}
