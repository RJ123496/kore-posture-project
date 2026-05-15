const NAV_OFFSET = -80

export function scrollToSection(href, onComplete) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return

  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.4 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
  }
  onComplete?.()
}

export function handleAnchorClick(e, onComplete) {
  const href = e.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  e.preventDefault()
  scrollToSection(href, onComplete)
}
