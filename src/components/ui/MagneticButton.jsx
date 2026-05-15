import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { handleAnchorClick } from '../../utils/smoothScroll'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const variants = {
  primary: 'btn-magnetic btn-magnetic--primary',
  secondary: 'btn-magnetic btn-magnetic--secondary',
  ghost: 'btn-magnetic btn-magnetic--ghost',
}

export default function MagneticButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
  showArrow = false,
}) {
  const ref = useRef(null)
  const canMagnet = useMediaQuery('(hover: hover) and (pointer: fine)')
  const widthClass = fullWidth ? 'w-full sm:w-auto' : ''
  const classes = `cursor-hover ${variants[variant]} ${widthClass} ${className}`

  const handleMouseMove = (e) => {
    if (!canMagnet || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
  }

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)'
  }

  const content = (
    <>
      <span className="btn-magnetic__fill" aria-hidden="true" />
      <span className="btn-magnetic__text relative z-10 inline-flex items-center gap-2">
        {children}
        {showArrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      </span>
    </>
  )

  const motionProps = {
    ref,
    className: `${classes} group`,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileTap: { scale: 0.98 },
  }

  if (href?.startsWith('#')) {
    return (
      <motion.a
        href={href}
        {...motionProps}
        onClick={(e) => handleAnchorClick(e, onClick)}
      >
        {content}
      </motion.a>
    )
  }

  if (href) {
    return (
      <motion.a href={href} {...motionProps} onClick={onClick}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} {...motionProps} onClick={onClick}>
      {content}
    </motion.button>
  )
}
