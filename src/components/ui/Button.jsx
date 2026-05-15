import { handleAnchorClick } from '../../utils/smoothScroll'

const variants = {
  primary:
    'bg-kore-accent text-white hover:bg-[#d47f2e] shadow-md hover:shadow-lg active:scale-[0.98]',
  secondary:
    'bg-transparent border-2 border-kore-primary text-kore-primary hover:bg-kore-primary hover:text-white active:scale-[0.98]',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 min-h-touch px-6 py-3 rounded-md font-semibold text-base transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-kore-accent focus-visible:ring-offset-2'

  const widthClass = fullWidth ? 'w-full sm:w-auto' : ''
  const classes = `${base} ${variants[variant]} ${widthClass} ${className}`

  if (href?.startsWith('#')) {
    return (
      <a
        href={href}
        className={classes}
        onClick={(e) => {
          handleAnchorClick(e, onClick)
        }}
      >
        {children}
      </a>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
