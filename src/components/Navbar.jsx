import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { handleAnchorClick } from '../utils/smoothScroll'
import { useIntro } from '../context/IntroContext'
import { useReducedMotion, useMediaQuery } from '../hooks/useMediaQuery'
import Logo from './ui/Logo'
import NavLink from './ui/NavLink'
import MagneticButton from './ui/MagneticButton'
import { EASE } from '../constants/easing'

const navLinks = [
  { label: 'Mission', href: '#mission' },
  { label: 'The Gap', href: '#the-gap' },
  { label: 'Our Pillars', href: '#pillars' },
  { label: 'Why This Works', href: '#why-this-works' },
  { label: 'Get Involved', href: '#get-involved' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { introComplete } = useIntro()
  const reducedMotion = useReducedMotion()
  const showLogoSubtitle = useMediaQuery('(min-width: 640px)')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  if (!introComplete) return null

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-500 ${
          scrolled ? 'nav-blur' : 'bg-transparent'
        }`}
        initial={reducedMotion ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: EASE.smooth }}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 lg:py-4"
          aria-label="Main navigation"
        >
          <a
            href="#hero"
            className="touch-target shrink-0 -ml-2 pl-2"
            onClick={(e) => handleAnchorClick(e, closeMenu)}
          >
            <Logo
              showSubtitle={showLogoSubtitle}
              className={showLogoSubtitle ? 'max-w-[200px]' : 'max-w-[118px]'}
            />
          </a>

          <ul className="hidden lg:flex items-center gap-2 xl:gap-4">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={reducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.06, ease: EASE.smooth }}
              >
                <NavLink href={link.href}>{link.label}</NavLink>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="hidden md:block lg:hidden"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <MagneticButton href="#get-involved" className="!py-2.5 !px-5 !text-sm">
              Partner
            </MagneticButton>
          </motion.div>

          <button
            type="button"
            className="lg:hidden touch-target p-2 -mr-2 text-kore-primary rounded-md focus-visible:ring-2 focus-visible:ring-kore-accent"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={26} strokeWidth={2} /> : <Menu size={26} strokeWidth={2} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-kore-charcoal/60 lg:hidden backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              className="fixed top-0 right-0 z-50 flex h-full w-full max-w-[min(100%,360px)] flex-col bg-kore-cream shadow-2xl lg:hidden safe-top safe-bottom"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', damping: 30, stiffness: 300 }
              }
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-kore-primary/10 px-5 py-4">
                <span className="font-display text-h3 text-kore-primary">Menu</span>
                <button
                  type="button"
                  className="touch-target p-2 text-kore-primary"
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto px-5 py-3">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, ease: EASE.smooth }}
                  >
                    <a
                      href={link.href}
                      className="flex min-h-touch items-center text-lg font-semibold text-kore-primary border-b border-kore-primary/8 hover:text-kore-accent transition-colors"
                      onClick={(e) => handleAnchorClick(e, closeMenu)}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div className="border-t border-kore-primary/10 p-5">
                <MagneticButton href="#get-involved" fullWidth onClick={closeMenu}>
                  Partner With Us
                </MagneticButton>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
