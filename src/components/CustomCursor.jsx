import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery'

export default function CustomCursor() {
  const canUse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reducedMotion = useReducedMotion()
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const scale = useMotionValue(1)
  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 })
  const springScale = useSpring(scale, { stiffness: 400, damping: 25 })

  useEffect(() => {
    if (!canUse || reducedMotion) return

    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const onOver = (e) => {
      const t = e.target.closest('a, button, .cursor-hover, .pillar-card, .cta-card')
      scale.set(t ? 2.2 : 1)
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onOver)
    }
  }, [canUse, reducedMotion, cursorX, cursorY, scale])

  if (!canUse || reducedMotion) return null

  return (
    <motion.div
      className="fixed top-0 left-0 z-[150] pointer-events-none mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        scale: springScale,
      }}
      aria-hidden="true"
    >
      <motion.div className="h-2 w-2 rounded-full bg-white" />
    </motion.div>
  )
}
