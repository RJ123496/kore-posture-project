import { motion } from 'framer-motion'
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery'

export function StaggerContainer({ children, className = '' }) {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const viewportMargin = isMobile ? '-50px' : '-80px'

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: viewportMargin }}
      variants={{
        visible: { transition: { staggerChildren: 0.15 } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const y = reducedMotion ? 0 : isMobile ? 16 : 30

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut' },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
