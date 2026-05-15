import { motion } from 'framer-motion'
import Container from './ui/Container'
import Overline from './ui/Overline'
import Counter from './ui/Counter'
import WordReveal from './ui/WordReveal'
import { StaggerContainer, StaggerItem } from './ui/StaggerContainer'
import { EASE } from '../constants/easing'

// TODO: Replace with verified statistics before public launch
const stats = [
  {
    value: 60,
    suffix: '%',
    label: 'of construction workers report chronic pain by age 40',
  },
  {
    value: 80,
    suffix: '%',
    label: 'of workplace injuries are musculoskeletal',
  },
  {
    value: 12,
    suffix: '%',
    label: 'of trades apprenticeships include body-care education',
  },
  {
    value: 50,
    suffix: 'B+',
    prefix: '$',
    label: 'spent annually on preventable workplace injuries (est.)',
  },
]

export default function Statistics() {
  return (
    <section
      id="by-the-numbers"
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 bg-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1B4D5C 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />
      <div className="section-line absolute top-0 left-0 right-0" aria-hidden="true" />

      <Container className="relative">
        <Overline>The Reality</Overline>
        <h2 className="font-display text-h1 text-kore-primary tracking-tight max-w-3xl">
          <WordReveal text="By The Numbers" />
        </h2>
        <p className="mt-6 text-body text-kore-gray max-w-2xl text-pretty">
          The scale of preventable harm in physical labor — and how early education changes the
          trajectory.
        </p>

        <StaggerContainer className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {stats.map((stat, i) => (
            <StaggerItem key={stat.label}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: EASE.smooth }}
              >
                <p className="font-display text-4xl sm:text-5xl lg:text-6xl text-kore-accent tracking-tight">
                  <Counter
                    target={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix || ''}
                    delay={i * 0.2}
                  />
                </p>
                <p className="mt-3 text-small text-kore-charcoal/75 leading-relaxed text-pretty">
                  {stat.label}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
