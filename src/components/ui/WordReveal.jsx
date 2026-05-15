import { motion } from 'framer-motion'
import { EASE } from '../../constants/easing'
import { useReducedMotion } from '../../hooks/useMediaQuery'

export default function WordReveal({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.06,
}) {
  const reducedMotion = useReducedMotion()
  const words = text.split(/\s+/)

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block mr-[0.28em] last:mr-0"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.55,
            ease: EASE.smooth,
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  )
}
