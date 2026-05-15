import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'
import { EASE } from '../../constants/easing'
import { useReducedMotion } from '../../hooks/useMediaQuery'

export default function Counter({ target, suffix = '', prefix = '', duration = 2, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [value, setValue] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView) return
    if (reducedMotion) {
      setValue(target)
      return
    }
    const controls = animate(0, target, {
      duration,
      delay,
      ease: EASE.smooth,
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [isInView, target, duration, delay, reducedMotion])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
