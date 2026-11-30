import React, { useState, useEffect, useRef, useCallback } from 'react'
import './tour.scss'

const TOUR_STEPS = [
  {
    targetKey: 'theme',
    title: 'Change Theme',
    description: 'Click this icon to switch between Glitch, Dark, and Light themes.',
  },
  {
    targetKey: 'projects',
    title: 'Explore Projects',
    description: 'Click the GitHub icon in the dock to view my full-stack projects.',
  },
  {
    targetKey: 'portrait',
    title: 'Interactive Portrait',
    description: 'Hover over my photo to assemble it.',
  },
  {
    targetKey: 'dock',
    title: 'macOS Application Dock',
    description: 'Open About Me, Resume, Terminal, Mail, Spotify and more from the dock.',
  },
  {
    targetKey: 'lock',
    title: 'System Lock',
    description: 'Press Lock to return to the lock screen anytime. That\'s it, enjoy!',
  },
]

const FirstVisitTour = ({ isHomeActive = false }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [targetRect, setTargetRect] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0, placement: 'bottom' })

  const cardRef = useRef(null)
  const prevFocusedElement = useRef(null)

  // Mobile / tablet detection: never run on mobile
  const isMobileDevice = useCallback(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(max-width: 820px), (hover: none) and (pointer: coarse)').matches
  }, [])

  // Auto-start 800ms after home screen appears for the first time
  useEffect(() => {
    if (!isHomeActive) return
    if (isMobileDevice()) return

    const tourDone = localStorage.getItem('portfolio.tourDone')
    if (!tourDone) {
      const timer = setTimeout(() => {
        prevFocusedElement.current = document.activeElement
        setCurrentStepIndex(0)
        setIsOpen(true)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [isHomeActive, isMobileDevice])

  // Listen for replay requests (from Apple menu "Take the tour" or menubar "?")
  useEffect(() => {
    const handleReplay = () => {
      if (isMobileDevice()) return
      prevFocusedElement.current = document.activeElement
      setCurrentStepIndex(0)
      setIsOpen(true)
    }

    window.addEventListener('portfolio-start-tour', handleReplay)
    return () => window.removeEventListener('portfolio-start-tour', handleReplay)
  }, [isMobileDevice])

  const step = TOUR_STEPS[currentStepIndex]

  // Calculate target element rect & tooltip coordinates
  const updatePosition = useCallback(() => {
    if (!isOpen || !step) return

    const targetEl = document.querySelector(`[data-tour="${step.targetKey}"]`)
    if (!targetEl) {
      // If target missing, advance or skip silently
      if (currentStepIndex < TOUR_STEPS.length - 1) {
        setCurrentStepIndex(prev => prev + 1)
      } else {
        closeTour()
      }
      return
    }

    const rect = targetEl.getBoundingClientRect()
    setTargetRect({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      targetKey: step.targetKey,
    })

    // Compute tooltip placement with collision avoidance
    const cardWidth = 280
    const cardHeight = 160
    const padding = 12

    let placement = 'bottom'
    let top = rect.bottom + padding
    let left = rect.left + rect.width / 2 - cardWidth / 2

    // If bottom collides with screen, place on top
    if (top + cardHeight > window.innerHeight - 10) {
      top = rect.top - cardHeight - padding
      placement = 'top'
    }

    // If step is portrait, place tooltip to the right of the portrait
    if (step.targetKey === 'portrait') {
      placement = 'right'
      left = Math.min(rect.right + 24, window.innerWidth - cardWidth - 24)
      top = Math.max(80, rect.top + rect.height * 0.35)
    }

    // Keep horizontally within viewport
    left = Math.max(16, Math.min(left, window.innerWidth - cardWidth - 16))

    setTooltipPos({ top, left, placement })
  }, [isOpen, step, currentStepIndex])

  // Recalculate on resize, theme change, and step change
  useEffect(() => {
    if (!isOpen) return

    updatePosition()

    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)

    let observer = null
    const targetEl = step ? document.querySelector(`[data-tour="${step.targetKey}"]`) : null
    if (targetEl && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updatePosition)
      observer.observe(targetEl)
    }

    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
      if (observer) observer.disconnect()
    }
  }, [isOpen, step, updatePosition])

  // Advancing steps
  const nextStep = () => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1)
    } else {
      closeTour()
    }
  }

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1)
    }
  }

  const closeTour = () => {
    setIsOpen(false)
    try {
      localStorage.setItem('portfolio.tourDone', 'true')
    } catch (_) {}
    if (prevFocusedElement.current && typeof prevFocusedElement.current.focus === 'function') {
      prevFocusedElement.current.focus()
    }
  }

  // Highlighted target stays clickable: clicking it performs normal action AND advances tour
  useEffect(() => {
    if (!isOpen || !step) return

    const targetEl = document.querySelector(`[data-tour="${step.targetKey}"]`)
    if (!targetEl) return

    const handleTargetClick = () => {
      if (step.targetKey === 'theme') {
        // Allow theme menu to open cleanly before step transition
        setTimeout(() => {
          nextStep()
        }, 220)
      } else {
        nextStep()
      }
    }

    targetEl.addEventListener('click', handleTargetClick)
    return () => targetEl.removeEventListener('click', handleTargetClick)
  }, [isOpen, step, currentStepIndex])

  // Keyboard navigation: Enter / Right = next, Left = back, Esc = skip
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeTour()
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault()
        nextStep()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prevStep()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, currentStepIndex])

  // Focus management
  useEffect(() => {
    if (isOpen && cardRef.current) {
      cardRef.current.focus()
    }
  }, [isOpen, currentStepIndex])

  if (!isOpen || !step || !targetRect) return null

  const isLastStep = currentStepIndex === TOUR_STEPS.length - 1
  const pad = targetRect.targetKey === 'dock' ? 6 : (targetRect.targetKey === 'portrait' ? 8 : 4)

  return (
    <div
      className="first-visit-tour-root"
      role="dialog"
      aria-modal="false"
      aria-label="First Visit Interactive Tour"
      aria-live="polite"
    >
      {/* Dimmed backdrop with rounded cutout spotlight around target element */}
      <div
        className="tour-spotlight-box"
        style={{
          position: 'fixed',
          left: `${Math.max(0, targetRect.left - pad)}px`,
          top: `${Math.max(0, targetRect.top - pad)}px`,
          width: `${targetRect.width + pad * 2}px`,
          height: `${targetRect.height + pad * 2}px`,
          borderRadius: targetRect.targetKey === 'portrait' ? '12px' : (targetRect.targetKey === 'dock' ? '22px' : '6px'),
        }}
        aria-hidden="true"
      />

      {/* Tooltip Card with theme tokens */}
      <div
        ref={cardRef}
        tabIndex={-1}
        className={`tour-tooltip-card placement-${tooltipPos.placement}`}
        style={{
          top: `${tooltipPos.top}px`,
          left: `${tooltipPos.left}px`,
        }}
        aria-labelledby="tour-step-title"
      >
        <div className="tour-card-header">
          <span className="tour-step-counter">
            STEP {currentStepIndex + 1} / {TOUR_STEPS.length}
          </span>
          <button
            type="button"
            className="tour-skip-btn"
            onClick={closeTour}
            title="Skip tour"
            aria-label="Skip tour"
          >
            SKIP
          </button>
        </div>

        <h3 id="tour-step-title" className="tour-step-title">
          {step.title}
        </h3>

        <p className="tour-step-desc">
          {step.description}
        </p>

        {/* Step dots */}
        <div className="tour-dots-row" aria-hidden="true">
          {TOUR_STEPS.map((_, i) => (
            <span
              key={i}
              className={`tour-dot ${i === currentStepIndex ? 'active' : ''}`}
            />
          ))}
        </div>

        <div className="tour-actions-row">
          <button
            type="button"
            className="tour-btn tour-back-btn"
            disabled={currentStepIndex === 0}
            onClick={prevStep}
            title="Previous step"
          >
            BACK
          </button>

          <button
            type="button"
            className="tour-btn tour-next-btn"
            onClick={nextStep}
            title={isLastStep ? 'Complete tour' : 'Next step'}
          >
            {isLastStep ? 'DONE' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FirstVisitTour
