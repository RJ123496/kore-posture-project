import { motion } from 'framer-motion'
import { EASE } from '../../constants/easing'
import { useReducedMotion } from '../../hooks/useMediaQuery'

export default function LineReveal({ lines, className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return (
      <div className={className}>
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    )
  }

  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.p
            className="text-pretty"
            initial={{ y: '100%', opacity: 0.4 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              delay: delay + i * 0.12,
              duration: 0.75,
              ease: EASE.slow,
            }}
          >
            {line}
          </motion.p>
        </div>
      ))}
      </div>
    )
  }
