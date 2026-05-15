import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Container from './ui/Container'
import Overline from './ui/Overline'
import WordReveal from './ui/WordReveal'
import { EASE, TRANSITION } from '../constants/easing'
import { useReducedMotion } from '../hooks/useMediaQuery'

// TODO: Replace with real testimonials from workers and partners
const quotes = [
  {
    text: 'Nobody ever taught me how to lift properly in 20 years of framing houses. My back paid the price.',
    name: 'James M.',
    role: 'Carpenter, 22 years',
  },
  {
    text: "We thought pain was just part of the job. It shouldn't have to be.",
    name: 'Sarah T.',
    role: 'Welder, 15 years',
  },
  {
    text: "After KORE's workshop, I started doing the mobility routine every morning. My shoulders haven't locked up since.",
    name: 'Marcus L.',
    role: 'Electrician Apprentice',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || paused) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(id)
  }, [paused, reducedMotion])

  const quote = quotes[index]

  return (
    <section
      id="voices"
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 bg-kore-cream grain overflow-hidden"
    >
      <Container>
        <Overline>From the Field</Overline>
        <h2 className="font-display text-h1 text-kore-primary tracking-tight">
          <WordReveal text="Voices" delay={0.1} />
        </h2>

        <div
          className="mt-12 sm:mt-16 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span className="font-display text-6xl sm:text-8xl text-kore-accent/25 leading-none select-none" aria-hidden="true">
            "
          </span>
          <div className="relative min-h-[200px] sm:min-h-[180px] pl-6 sm:pl-8 border-l-4 border-kore-accent">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={TRANSITION.medium}
              >
                <p className="font-display text-h2 italic text-kore-primary text-pretty leading-snug">
                  {quote.text}
                </p>
                <footer className="mt-6 sm:mt-8">
                  <cite className="not-italic">
                    <span className="block font-semibold text-kore-charcoal">{quote.name}</span>
                    <span className="block text-small text-kore-gray mt-1">{quote.role}</span>
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex gap-2" aria-label="Quote navigation">
            {quotes.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'w-8 bg-kore-accent' : 'w-4 bg-kore-primary/20 hover:bg-kore-primary/40'
                }`}
                onClick={() => setIndex(i)}
                aria-label={`Show quote ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
