import FadeInUp from './FadeInUp'
import Overline from './Overline'
import WordReveal from './WordReveal'

export default function SectionHeading({
  overline,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClass =
    align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'

  const accentAlign =
    align === 'left' ? '' : align === 'right' ? 'ml-auto' : 'mx-auto'

  return (
    <FadeInUp className={`mb-12 sm:mb-14 md:mb-16 max-w-4xl ${alignClass} ${accentAlign}`}>
      {overline && <Overline light={light}>{overline}</Overline>}
      <h2
        className={`font-display text-h1 tracking-tight ${
          light ? 'text-kore-cream' : 'text-kore-primary'
        }`}
      >
        <WordReveal text={title} />
      </h2>
      {subtitle && (
        <p
          className={`mt-5 sm:mt-6 text-body max-w-2xl leading-relaxed text-pretty ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-kore-cream/80' : 'text-kore-gray'}`}
        >
          {subtitle}
        </p>
      )}
    </FadeInUp>
  )
}
