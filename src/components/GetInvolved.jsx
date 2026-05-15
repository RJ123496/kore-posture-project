import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Send, Mail } from 'lucide-react'
import Container from './ui/Container'
import Overline from './ui/Overline'
import WordReveal from './ui/WordReveal'
import MagneticButton from './ui/MagneticButton'
import FadeInUp from './ui/FadeInUp'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { EASE } from '../constants/easing'

export default function GetInvolved() {
  const [submitted, setSubmitted] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const reducedMotion = useReducedMotion()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="get-involved"
      className="relative py-20 sm:py-28 md:py-32 lg:py-40 bg-gradient-to-b from-[#F8F2EA] via-kore-cream to-kore-accent/8"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <Overline className="text-center">Get Involved</Overline>
          <h2 className="font-display text-h1 text-kore-primary tracking-tight">
            <WordReveal text="Partner With Us" />
          </h2>
          <p className="mt-6 text-body text-kore-charcoal/85 text-pretty leading-relaxed">
            Two paths in — same mission. Whether you employ workers or you are one, we're here
            to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          <motion.a
            href="#contact-form"
            className="cta-card cursor-hover group bg-white/90 border-kore-primary/10 backdrop-blur-sm"
            initial={reducedMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE.smooth }}
            onClick={(e) => {
              e.preventDefault()
              setShowForm(true)
              document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <p className="text-overline text-kore-accent uppercase">Employers & Programs</p>
            <h3 className="mt-3 font-display text-h3 text-kore-primary text-pretty">
              Bring KORE to your workplace or classroom
            </h3>
            <p className="mt-4 text-body text-kore-gray text-pretty">
              Trades training programs, employers, clinics, and co-ops — let's build prevention
              into how you work.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-kore-primary group-hover:text-kore-accent transition-colors">
              Partner With Us
              <ArrowRight className="h-5 w-5 cta-card__arrow" />
            </span>
          </motion.a>

          <motion.a
            href="mailto:hello@koreposture.org?subject=Resource%20Request"
            className="cta-card cursor-hover group bg-kore-primary/5 border-kore-primary/15"
            initial={reducedMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE.smooth }}
          >
            <p className="text-overline text-kore-sage uppercase">Workers & Tradespeople</p>
            <h3 className="mt-3 font-display text-h3 text-kore-primary text-pretty">
              Free resources for your body and your career
            </h3>
            <p className="mt-4 text-body text-kore-gray text-pretty">
              Plain-language guides, mobility routines, and body mechanics built for real jobs —
              not clinic waiting rooms.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-kore-primary group-hover:text-kore-accent transition-colors">
              Get Resources
              <ArrowRight className="h-5 w-5 cta-card__arrow" />
            </span>
          </motion.a>
        </div>

        <p className="mt-12 text-center text-small text-kore-gray">
          Questions?{' '}
          <a
            href="mailto:hello@koreposture.org"
            className="font-semibold text-kore-primary hover:text-kore-accent transition-colors"
          >
            hello@koreposture.org
          </a>
        </p>

        {(showForm || submitted) && (
          <FadeInUp className="mt-16 sm:mt-20 max-w-2xl mx-auto w-full" id="contact-form">
            {submitted ? (
              <motion.div
                className="rounded-sm bg-white p-10 shadow-lg border border-kore-sage/20 text-center"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="font-display text-h3 text-kore-primary">Thank you.</p>
                <p className="mt-3 text-body text-kore-gray">We'll be in touch soon.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-sm bg-white/95 backdrop-blur-sm p-6 sm:p-10 border border-kore-primary/10 shadow-lg"
              >
                <h3 className="font-display text-h3 text-kore-primary mb-6">Send a message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-kore-primary mb-2">
                      Name
                    </label>
                    <input id="name" name="name" type="text" required className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-kore-primary mb-2">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="organization" className="block text-sm font-semibold text-kore-primary mb-2">
                      Organization
                    </label>
                    <input id="organization" name="organization" type="text" className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold text-kore-primary mb-2">
                      Message
                    </label>
                    <textarea id="message" name="message" rows={4} required className="input-field min-h-[120px] py-3 resize-y" />
                  </div>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                  <MagneticButton type="submit" className="sm:!w-auto">
                    <Send size={18} aria-hidden="true" />
                    Send Message
                  </MagneticButton>
                  <a
                    href="mailto:hello@koreposture.org"
                    className="touch-target justify-center gap-2 text-sm font-semibold text-kore-primary hover:text-kore-accent"
                  >
                    <Mail size={18} className="shrink-0" />
                    hello@koreposture.org
                  </a>
                </div>
              </form>
            )}
          </FadeInUp>
        )}
      </Container>
    </section>
  )
}
