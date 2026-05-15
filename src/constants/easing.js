/** Premium cubic-bezier curves — use instead of default ease/linear */
export const EASE = {
  smooth: [0.25, 0.46, 0.45, 0.94],
  snap: [0.76, 0, 0.24, 1],
  slow: [0.43, 0.13, 0.23, 0.96],
  bounce: [0.68, -0.55, 0.265, 1.55],
  expo: [0.87, 0, 0.13, 1],
}

export const TRANSITION = {
  fast: { duration: 0.35, ease: EASE.snap },
  medium: { duration: 0.6, ease: EASE.smooth },
  slow: { duration: 0.9, ease: EASE.slow },
  dramatic: { duration: 1.2, ease: EASE.expo },
}
