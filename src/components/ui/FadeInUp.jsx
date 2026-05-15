import { motion } from 'framer-motion'
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery'
import { EASE } from '../../constants/easing'

export default function FadeInUp({ children, delay = 0, className = '' }) {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const y = reducedMotion ? 0 : isMobile ? 20 : 40
  const viewportMargin = isMobile ? '-50px' : '-100px'

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{ duration: 0.7, delay, ease: EASE.smooth }}
    >
      {children}
    </motion.div>
  )
}
