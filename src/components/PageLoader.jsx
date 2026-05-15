import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntro } from '../context/IntroContext'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { EASE, TRANSITION } from '../constants/easing'

export default function PageLoader() {
  const { introComplete, setIntroComplete } = useIntro()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setIntroComplete(true)
      return
    }
    const timer = setTimeout(() => setIntroComplete(true), 2200)
    return () => clearTimeout(timer)
  }, [reducedMotion, setIntroComplete])

  if (reducedMotion) return null

  return (
    <AnimatePresence>
      {!introComplete && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-kore-primary"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE.expo }}
        >
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE.slow }}
          >
            <motion.h1
              className="font-display text-display text-kore-cream tracking-tight"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...TRANSITION.slow }}
            >
              KORE
            </motion.h1>
            <motion.p
              className="mt-2 text-overline text-kore-cream/60 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5, ease: EASE.smooth }}
            >
              The Posture Project
            </motion.p>
            <motion.div
              className="mx-auto mt-6 h-0.5 bg-kore-accent origin-left"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.35, duration: 1.4, ease: EASE.smooth }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
