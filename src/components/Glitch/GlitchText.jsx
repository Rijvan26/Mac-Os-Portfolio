import React from 'react'
import { useGlitch } from '../../context/GlitchContext'
import './glitchText.scss'

/**
 * GlitchText Component
 * All text glitch effects route through useGlitch hook.
 * Only applies glitch in the glitch theme when intensity is 'low' or 'full'.
 * Dark, light, reduced-motion, and 'off' states render 100% clean, crisp text.
 */
const GlitchText = ({ text, children, as: Component = 'span', className = '', ...props }) => {
  const { effectiveGlitch, isGlitchActive } = useGlitch()

  let content = ''
  if (text !== undefined && text !== null) {
    content = String(text)
  } else if (typeof children === 'string') {
    content = children
  } else if (Array.isArray(children)) {
    content = children.join('')
  } else if (children !== undefined && children !== null) {
    content = String(children)
  }

  if (!isGlitchActive) {
    return (
      <Component className={`clean-glitch-text ${className}`.trim()} {...props}>
        {content}
      </Component>
    )
  }

  return (
    <Component
      className={`glitch-text glitch-${effectiveGlitch} ${className}`.trim()}
      data-text={content}
      {...props}
    >
      {content}
    </Component>
  )
}

export default GlitchText
