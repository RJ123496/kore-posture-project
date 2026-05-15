import { motion } from 'framer-motion'
import Container from './ui/Container'
import Overline from './ui/Overline'
import WordReveal from './ui/WordReveal'
import LineReveal from './ui/LineReveal'
import { useIsMobile, useReducedMotion } from '../hooks/useMediaQuery'
import { EASE } from '../constants/easing'

const bodyLines = [
  "Trades and manual labor workers build everything we live in, eat from, and depend on — yet they're chronically underserved by preventive health resources.",
  'The pain they face is specific to the jobs they do. Over time, they develop overuse injuries.',
  'By the time pain drives them to a clinic, the damage is often years deep.',
]

export default function TheGap() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()

  return (
    <section id="the-gap" className="relative py-20 sm:py-28 md:py-32 lg:py-40 bg-white overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -left-6 top-1/4 font-display text-[7rem] sm:text-[10rem] lg:text-[14rem] leading-none text-kore-primary/[0.035] select-none"
        initial={reducedMotion ? false : { opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE.slow }}
        aria-hidden="true"
      >
        ?
      </motion.div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="lg:col-span-7 min-w-0">
            <Overline>The Problem</Overline>
            <h2 className="font-display text-h1 text-kore-primary tracking-tight">
              <WordReveal text="The Gap We're Closing" />
            </h2>
          </div>

          <motion.div
            className="lg:col-span-5 lg:-mt-8 xl:-mt-12 min-w-0"
            initial={reducedMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: isMobile ? '-50px' : '-80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE.slow }}
          >
            <LineReveal
              lines={bodyLines}
              className="space-y-5 text-body text-kore-charcoal/88"
              delay={0.15}
            />
            <p className="mt-6 text-body text-kore-charcoal/88 text-pretty">
              We want to reach them earlier — during apprenticeship, on the job site, in the
              field — and provide an outlook on how they can keep their joints and muscles
              healthy and functioning.
            </p>

            <div className="mt-10 rounded-sm border-l-4 border-kore-accent bg-kore-cream/80 p-6 sm:p-8 backdrop-blur-sm">
              <p className="font-display text-h3 text-kore-primary text-pretty">
                Reach them before the damage sets in.
              </p>
              <p className="mt-3 text-small text-kore-gray">
                Apprenticeship · Job site · Field
              </p>
            </div>
          </motion.div>
        </div>
      </Container>

      <div
        className="absolute bottom-0 left-0 right-0 h-12 md:h-16 bg-kore-cream"
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />
    </section>
  )
}
