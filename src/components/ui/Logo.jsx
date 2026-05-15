const PRIMARY = '#1B4D5C'
const ACCENT = '#E8913A'

function SpineIcon({ className }) {
  const bars = [
    { w: 14, y: 0 },
    { w: 16, y: 7 },
    { w: 18, y: 14, fill: ACCENT },
    { w: 20, y: 21 },
    { w: 22, y: 28 },
    { w: 24, y: 35 },
  ]

  return (
    <g className={className} aria-hidden="true">
      {bars.map((bar, i) => (
        <rect
          key={i}
          x={(28 - bar.w) / 2}
          y={bar.y}
          width={bar.w}
          height={5}
          rx={2}
          fill={bar.fill ?? 'currentColor'}
        />
      ))}
    </g>
  )
}

/**
 * Transparent-background KORE wordmark (replaces logo.png in nav/footer).
 * @param {'default' | 'light'} variant — default for cream/light bg; light for dark footer
 * @param {boolean} showSubtitle — show "THE POSTURE PROJECT" line
 */
export default function Logo({
  className = '',
  variant = 'default',
  showSubtitle = true,
}) {
  const isLight = variant === 'light'
  const primary = isLight ? '#F5F0EB' : PRIMARY
  const subtitle = isLight ? 'rgba(245, 240, 235, 0.65)' : '#6B7280'
  const width = showSubtitle ? 220 : 118

  return (
    <svg
      viewBox={`0 0 ${width} 44`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-9 w-auto sm:h-11 ${className}`}
      role="img"
      aria-label="KORE — The Posture Project"
    >
      <g style={{ color: primary }}>
        <SpineIcon />
      </g>

      <text
        x="36"
        y="26"
        fill={primary}
        style={{
          fontFamily: '"Source Sans 3", system-ui, sans-serif',
          fontSize: '22px',
          fontWeight: 700,
          letterSpacing: '0.02em',
        }}
      >
        KORE
      </text>

      {showSubtitle && (
        <text
          x="36"
          y="38"
          fill={subtitle}
          style={{
            fontFamily: '"Source Sans 3", system-ui, sans-serif',
            fontSize: '6.5px',
            fontWeight: 500,
            letterSpacing: '0.28em',
          }}
        >
          THE POSTURE PROJECT
        </text>
      )}
    </svg>
  )
}
