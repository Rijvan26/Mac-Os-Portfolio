import React from 'react'
import { useGlitch } from '../../context/GlitchContext'
import './glitchDivider.scss'

/**
 * GlitchDivider
 * Horizontal divider line below hero actions/socials.
 * - In Glitch mode (low/full): animated left-to-right emerald signal pulse,
 *   chromatic RGB tear segments, and drifting glitch micro-sparks synced with the portrait.
 * - In Dark, Light, Off, or reduced-motion: crisp 1px static hairline.
 */
const GlitchDivider = ({ className = '' }) => {
  const { effectiveGlitch, isGlitchActive } = useGlitch()

  if (!isGlitchActive) {
    return <div className={`hero-divider hero-divider-static ${className}`.trim()} aria-hidden="true" />
  }

  return (
    <div
      className={`hero-divider hero-divider-glitch glitch-level-${effectiveGlitch} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="glitch-divider-base" />
      <span className="glitch-divider-beam" />
      <span className="glitch-divider-tear glitch-divider-red" />
      <span className="glitch-divider-tear glitch-divider-cyan" />
      <span className="glitch-divider-spark spark-1" />
      <span className="glitch-divider-spark spark-2" />
      <span className="glitch-divider-spark spark-3" />
    </div>
  )
}

export default GlitchDivider
