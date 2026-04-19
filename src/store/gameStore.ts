import { create } from 'zustand'
import { randomColor, type HSL } from '../lib/color'
import { calculateScore } from '../lib/scoring'

export type GamePhase = 'idle' | 'showing' | 'guessing' | 'result'

type GameState = {
  phase: GamePhase
  target: HSL
  guess: HSL
  score: number
  interacted: boolean
  round: number
  startRound: () => void
  beginGuessing: () => void
  updateGuess: (partial: Partial<HSL>) => void
  submitGuess: () => void
  playAgain: () => void
}

const DEFAULT_GUESS: HSL = { h: 180, s: 50, l: 50 }

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'idle',
  target: randomColor(),
  guess: DEFAULT_GUESS,
  score: 0,
  interacted: false,
  round: 0,

  startRound: () => {
    set({
      phase: 'showing',
      target: randomColor(),
      guess: DEFAULT_GUESS,
      score: 0,
      interacted: false,
      round: get().round + 1,
    })
  },

  beginGuessing: () => {
    set({ phase: 'guessing' })
  },

  updateGuess: (partial) => {
    set((s) => ({
      guess: { ...s.guess, ...partial },
      interacted: true,
    }))
  },

  submitGuess: () => {
    const { target, guess } = get()
    const score = calculateScore(target, guess)
    set({ phase: 'result', score })
  },

  playAgain: () => {
    get().startRound()
  },
}))
