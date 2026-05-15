import { handleAnchorClick } from '../../utils/smoothScroll'

export default function NavLink({ href, children, onClick, className = '' }) {
  return (
    <a
      href={href}
      className={`nav-link touch-target relative inline-flex items-center px-1 text-sm font-semibold text-kore-charcoal/85 hover:text-kore-primary transition-colors ${className}`}
      onClick={(e) => handleAnchorClick(e, onClick)}
    >
      {children}
    </a>
  )
}
