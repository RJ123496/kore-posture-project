import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import MagneticButton from './ui/MagneticButton'
import Container from './ui/Container'
import SpineGraphic from './ui/SpineGraphic'
import WordReveal from './ui/WordReveal'
import Overline from './ui/Overline'
import ScrollIndicator from './ScrollIndicator'
import { useIntro } from '../context/IntroContext'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { EASE, TRANSITION } from '../constants/easing'

export default function Hero() {
  const ref = useRef(null)
  const { introComplete } = useIntro()
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, reducedMotion ? 0 : -120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion ? '0%' : '15%'])
  const graphicY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 100])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100dvh] flex items-center overflow-hidden grain safe-top"
    >
      <motion.div
        className="absolute inset-0 hero-bg"
        style={
          reducedMotion
            ? undefined
            : { scale: introComplete ? bgScale : 1.05, y: bgY }
        }
        aria-hidden="true"
      />

      <motion.div
        className="pointer-events-none absolute -right-12 top-[20%] hidden md:block w-56 lg:w-96 opacity-[0.07] lg:opacity-[0.1] text-kore-primary"
        style={reducedMotion ? undefined : { y: graphicY }}
        aria-hidden="true"
      >
        <SpineGraphic />
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-16 md:h-24 bg-kore-cream section-divider-top"
        aria-hidden="true"
      />

      <Container className="relative z-10 w-full pt-28 pb-24 sm:pt-32 sm:pb-28 md:pt-36 md:pb-32 lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-12 lg:items-center">
        <motion.div
          className="lg:col-span-7 text-left max-w-3xl"
          style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
          initial={reducedMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={
            introComplete
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.05 }
          }
          transition={{ duration: 1.2, ease: EASE.expo }}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, ...TRANSITION.slow }}
          >
            <Overline>Kinesiology Outreach for Resilient Employment</Overline>
          </motion.div>

          <h1 className="font-display text-hero text-kore-primary text-balance mt-2">
            {introComplete && (
              <WordReveal
                text="Preventive Care Before Chronic Injury Becomes Reality"
                delay={0.25}
                stagger={0.05}
              />
            )}
          </h1>

          <motion.p
            className="mt-6 sm:mt-8 max-w-xl text-body-lg text-kore-charcoal/88 text-pretty leading-relaxed"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, ...TRANSITION.slow }}
          >
            Bringing kinesiology and body-care education to tradespeople, manual laborers, and
            farmers — the people who need it most but receive it least.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.95, ...TRANSITION.slow }}
          >
            <MagneticButton href="#pillars" fullWidth>
              Learn How We Work
            </MagneticButton>
            <MagneticButton href="#get-involved" variant="secondary" fullWidth>
              Partner With Us
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="hidden lg:flex lg:col-span-5 justify-end items-center"
          initial={reducedMotion ? false : { opacity: 0, x: 40 }}
          animate={introComplete ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 1, ease: EASE.slow }}
        >
          <motion.div
            className="w-64 xl:w-80 text-kore-primary"
            animate={reducedMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SpineGraphic animated />
          </motion.div>
        </motion.div>
      </Container>

      <ScrollIndicator />
    </section>
  )
}
