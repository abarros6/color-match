import { motion } from 'framer-motion'
import { hslToCss } from '../lib/color'
import type { HSL } from '../lib/color'

type Props = {
  color: HSL
  label?: string
  size?: 'lg' | 'md' | 'sm'
  className?: string
}

const sizeMap = {
  lg: 'h-64 md:h-72',
  md: 'h-36',
  sm: 'h-24',
}

export function ColorDisplay({ color, label, size = 'lg', className = '' }: Props) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-2 text-center">
          {label}
        </div>
      )}
      <motion.div
        className={`w-full rounded-3xl ${sizeMap[size]}`}
        style={{
          background: hslToCss(color),
          boxShadow:
            'inset 0 0 0 1px rgba(255,255,255,0.1), 0 20px 60px -20px rgba(0,0,0,0.6)',
        }}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </div>
  )
}
