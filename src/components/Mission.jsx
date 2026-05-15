import { motion } from 'framer-motion'
import Container from './ui/Container'
import Overline from './ui/Overline'
import { EASE } from '../constants/easing'
import { useReducedMotion } from '../hooks/useMediaQuery'

export default function Mission() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="mission" className="relative py-20 sm:py-28 md:py-32 lg:py-40 bg-kore-cream">
      <motion.div className="section-line absolute top-0 left-0 right-0" aria-hidden="true" />
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reducedMotion ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE.slow }}
        >
          <Overline className="text-center">Our Mission</Overline>
          <p className="font-display text-mission text-kore-primary text-pretty leading-relaxed">
            We bring kinesiology and preventive health knowledge to the people who need it most
            but receive it least: tradespeople, manual laborers, farmers, and other physically
            demanding workforces. We provide preventive care through education — before chronic
            injury becomes their reality.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
