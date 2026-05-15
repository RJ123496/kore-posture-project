import { motion } from 'framer-motion'
import Container from './ui/Container'
import Overline from './ui/Overline'
import { useIsMobile, useReducedMotion } from '../hooks/useMediaQuery'
import { EASE } from '../constants/easing'

const statements = [
  {
    headline: 'We go to them.',
    body: 'Most preventive health initiatives expect people to come to clinics. We go to job sites, classrooms, and places of work.',
    from: 'left',
  },
  {
    headline: 'We build for the real audience.',
    body: "Most materials assume a clinical literacy these communities were never handed. We build for the audience that's actually there.",
    from: 'right',
  },
]

export default function WhyThisWorks() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="why-this-works"
      className="relative w-full py-20 sm:py-28 md:py-32 lg:py-40 bg-kore-primary text-kore-cream overflow-hidden grain"
    >
      <motion.div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -12deg,
            transparent,
            transparent 48px,
            rgba(255,255,255,0.04) 48px,
            rgba(255,255,255,0.04) 49px
          )`,
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <Overline light>The Difference</Overline>
        <h2 className="font-display text-h1 text-kore-cream tracking-tight mb-14 sm:mb-20">
          Why This Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">
          {statements.map((item, i) => (
            <motion.blockquote
              key={item.headline}
              className="relative min-w-0 px-2 sm:px-4"
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      x: item.from === 'left' ? (isMobile ? 0 : -80) : isMobile ? 0 : 80,
                    }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: i * 0.15, ease: EASE.slow }}
            >
              <div
                className={`h-1 w-16 bg-kore-accent mb-6 ${
                  item.from === 'right' ? 'md:ml-auto' : ''
                }`}
                aria-hidden="true"
              />
              <p className="font-display text-statement text-kore-cream text-pretty leading-snug">
                {item.headline}
              </p>
              <p className="mt-5 text-body text-kore-cream/78 leading-relaxed text-pretty">
                {item.body}
              </p>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </section>
  )
}
