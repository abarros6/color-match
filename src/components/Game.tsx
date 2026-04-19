import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import { ColorDisplay } from './ColorDisplay'
import { Sliders } from './Sliders'
import { ScoreDisplay } from './ScoreDisplay'

const SHOW_DURATION_MS = 1500

function IdleScreen() {
  const startRound = useGameStore((s) => s.startRound)
  return (
    <motion.div
      key="idle"
      className="flex flex-col items-center gap-8 w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="flex flex-col items-center gap-3 pt-6">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Color Match
        </h1>
        <p className="text-white/60 text-center max-w-sm">
          Memorize the color. Recreate it. The closer you get, the higher you
          score.
        </p>
      </div>
      <motion.button
        onClick={startRound}
        className="px-10 py-4 rounded-2xl font-semibold bg-white text-black"
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        Start
      </motion.button>
    </motion.div>
  )
}

function ShowingScreen() {
  const target = useGameStore((s) => s.target)
  const beginGuessing = useGameStore((s) => s.beginGuessing)

  useEffect(() => {
    const t = setTimeout(beginGuessing, SHOW_DURATION_MS)
    return () => clearTimeout(t)
  }, [beginGuessing])

  return (
    <motion.div
      key="showing"
      className="flex flex-col items-center gap-6 w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
        Memorize this
      </div>
      <ColorDisplay color={target} />
      <motion.div
        className="h-1 w-full rounded-full bg-white/10 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="h-full bg-white"
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: SHOW_DURATION_MS / 1000, ease: 'linear' }}
        />
      </motion.div>
    </motion.div>
  )
}

function GuessingScreen() {
  const guess = useGameStore((s) => s.guess)
  const interacted = useGameStore((s) => s.interacted)
  const submitGuess = useGameStore((s) => s.submitGuess)

  return (
    <motion.div
      key="guessing"
      className="flex flex-col items-center gap-6 w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <ColorDisplay color={guess} label="Your guess" size="md" />
      <Sliders />
      <motion.button
        onClick={submitGuess}
        disabled={!interacted}
        className="w-full py-4 rounded-2xl font-semibold text-base bg-white text-black disabled:opacity-40 disabled:cursor-not-allowed"
        whileTap={interacted ? { scale: 0.97 } : undefined}
        whileHover={interacted ? { scale: 1.01 } : undefined}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        Submit
      </motion.button>
    </motion.div>
  )
}

export function Game() {
  const phase = useGameStore((s) => s.phase)

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-[500px] flex flex-col items-center">
        <AnimatePresence mode="wait">
          {phase === 'idle' && <IdleScreen />}
          {phase === 'showing' && <ShowingScreen />}
          {phase === 'guessing' && <GuessingScreen />}
          {phase === 'result' && <ScoreDisplay key="result" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
