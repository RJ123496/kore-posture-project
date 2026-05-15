import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useIntro } from '../context/IntroContext'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { EASE } from '../constants/easing'

export default function ScrollIndicator() {
  const { introComplete } = useIntro()
  const reducedMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!introComplete) return
    const onScroll = () => {
      if (window.scrollY > 48) setHidden(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [introComplete])

  if (reducedMotion || !introComplete || hidden) return null

  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.6, ease: EASE.smooth }}
    >
      <span className="text-overline text-kore-primary/50 uppercase">Scroll</span>
      <motion.div
        className="h-12 w-px bg-kore-primary/30 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-1/2 w-full bg-kore-accent"
          animate={{ y: ['0%', '200%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}
