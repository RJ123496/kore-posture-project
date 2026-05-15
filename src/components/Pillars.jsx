import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Sprout } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Container from './ui/Container'
import { EASE } from '../constants/easing'
import { useReducedMotion } from '../hooks/useMediaQuery'

const pillars = [
  {
    number: '01',
    title: 'Prevention at the Source: Apprenticeship Outreach',
    icon: GraduationCap,
    accent: 'border-t-kore-accent',
    iconBg: 'bg-kore-accent/15 text-kore-accent',
    offset: '',
    from: { x: -60, y: 40 },
    content:
      'We partner with trades training programs (welding, electrical, plumbing, carpentry) to embed body-care education before chronic damage sets in. Working alongside physiotherapists and physicians, we develop trade-specific mobility routines, ergonomic strategies for awkward working positions (overhead work, confined spaces, prolonged kneeling), and early warning sign education. Apprenticeship is the ideal intervention window — habits formed now last a career.',
  },
  {
    number: '02',
    title: "Managing What's Already There: Workplace Toolkits",
    icon: Briefcase,
    accent: 'border-t-kore-primary',
    iconBg: 'bg-kore-primary/15 text-kore-primary',
    offset: 'lg:mt-10',
    from: { x: 0, y: 80 },
    content:
      "For workers already living with chronic pain, we build plain-language, culturally sensitive resources (pamphlets, short videos, social media content) that explain what's happening in their bodies and offer practical rehab. We deliver these directly to trade companies and partner with physiotherapy clinics and community health centers whose clients struggle with patient comprehension. The goal: bridge the gap between clinical advice and the realities of a working body.",
  },
  {
    number: '03',
    title: 'Bringing Kinesiology to the Field: On-Site Partnerships',
    icon: Sprout,
    accent: 'border-t-kore-sage',
    iconBg: 'bg-kore-sage/20 text-kore-sage',
    offset: 'lg:mt-5',
    from: { x: 60, y: 40 },
    content:
      'Some of the highest rates of musculoskeletal injury occur in jobs where almost no one brings kinesiology knowledge: farming, landscaping, warehousing, construction labor, food processing. We partner directly with worksites — local farms, community gardens, agricultural co-ops, small contractors, and labor-heavy employers. We inform people about body mechanics tailored to the actual work being done: planting, hauling, lifting, repetitive harvest or assembly motion, prolonged standing. By meeting workers where they are (literally), we adapt the prevention model for environments that classroom-based health education rarely reaches.',
  },
]

function PillarCard({ pillar, index }) {
  const Icon = pillar.icon
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={`min-w-0 h-full ${pillar.offset}`}
      initial={reducedMotion ? false : { opacity: 0, ...pillar.from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: EASE.smooth }}
    >
      <article
        className={`pillar-card cursor-hover flex flex-col h-full rounded-sm overflow-hidden border-t-4 ${pillar.accent}`}
      >
        <div className="p-5 sm:p-7 lg:p-9 flex-1 flex flex-col min-w-0">
          <span
            className="font-display text-5xl sm:text-6xl text-kore-primary/15 leading-none select-none"
            aria-hidden="true"
          >
            {pillar.number}
          </span>
          <div
            className={`mt-5 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-sm ${pillar.iconBg}`}
          >
            <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h3 className="mt-6 font-display text-h3 text-kore-primary leading-snug text-pretty">
            {pillar.title}
          </h3>
          <p className="mt-4 text-body text-kore-charcoal/82 leading-relaxed flex-1 text-pretty">
            {pillar.content}
          </p>
        </div>
      </article>
    </motion.div>
  )
}

export default function Pillars() {
  return (
    <section id="pillars" className="relative py-20 sm:py-28 md:py-32 lg:py-40 bg-kore-cream grain">
      <Container>
        <SectionHeading
          overline="Our Approach"
          title="Three Program Pillars"
          subtitle="How we meet workers where they are — before, during, and throughout a career of physical labor."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.number} pillar={pillar} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
