import { Linkedin, Instagram, Mail } from 'lucide-react'
import Container from './ui/Container'
import Logo from './ui/Logo'
import { handleAnchorClick } from '../utils/smoothScroll'

const footerLinks = [
  { label: 'Mission', href: '#mission' },
  { label: 'The Gap', href: '#the-gap' },
  { label: 'Our Pillars', href: '#pillars' },
  { label: 'Why This Works', href: '#why-this-works' },
  { label: 'Get Involved', href: '#get-involved' },
]

const socialLinks = [
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'Email', href: 'mailto:hello@koreposture.org', icon: Mail },
]

export default function Footer() {
  return (
    <footer className="bg-kore-charcoal text-kore-cream/90 safe-bottom">
      <Container className="py-12 sm:py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="min-w-0 shrink-0">
            <Logo variant="light" showSubtitle className="h-9 sm:h-10 max-w-[200px]" />
            <p className="mt-4 font-display text-base sm:text-lg text-kore-cream text-pretty max-w-xs">
              Preventive care. Before it's too late.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="min-w-0">
            <ul className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-6">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="touch-target inline-flex items-center text-sm text-kore-cream/75 hover:text-kore-accent transition-colors py-1"
                    onClick={link.href.startsWith('#') ? handleAnchorClick : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-3 sm:gap-4 shrink-0">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="touch-target rounded-full border border-kore-cream/25 text-kore-cream/75 hover:border-kore-accent hover:text-kore-accent transition-colors"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-kore-cream/10">
          <p className="text-xs sm:text-sm text-kore-cream/50 text-center md:text-left">
            © 2026 KORE. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
