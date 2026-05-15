export default function Overline({ children, className = '', light = false }) {
  return (
    <p
      className={`text-overline font-medium uppercase mb-4 sm:mb-5 ${
        light ? 'text-kore-accent' : 'text-kore-accent'
      } ${className}`}
    >
      {children}
    </p>
  )
}
