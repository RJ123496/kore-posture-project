import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useMediaQuery'

const vertebrae = [
  { width: 48, color: 'currentColor' },
  { width: 56, color: 'currentColor' },
  { width: 64, color: '#E8913A' },
  { width: 72, color: 'currentColor' },
  { width: 80, color: 'currentColor' },
  { width: 88, color: 'currentColor' },
]

export default function SpineGraphic({ className = '', animated = false }) {
  const reducedMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 120 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto max-w-full ${className}`}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <title>Abstract spine illustration</title>
      {vertebrae.map((v, i) => {
        const y = 20 + i * 42
        const x = (120 - v.width) / 2

        if (animated && !reducedMotion) {
          return (
            <motion.rect
              key={i}
              x={x}
              y={y}
              width={v.width}
              height={28}
              rx={8}
              fill={v.color}
              opacity={v.color === '#E8913A' ? 1 : 0.85}
              initial={{ opacity: 0, scaleX: 0.5 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            />
          )
        }

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={v.width}
            height={28}
            rx={8}
            fill={v.color}
            opacity={v.color === '#E8913A' ? 1 : 0.85}
          />
        )
      })}
    </svg>
  )
}
