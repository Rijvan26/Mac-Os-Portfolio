import React, { useState, useEffect, useRef } from 'react'
import './mobileNotice.scss'

const MobileDesktopModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const modalRef = useRef(null)
  const primaryBtnRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Device check: mobile / tablet-like
    const isMobileDevice = window.matchMedia(
      '(max-width: 820px), (hover: none) and (pointer: coarse)'
    ).matches

    if (!isMobileDevice) return

    // Once per session check
    try {
      const noticeDismissed = sessionStorage.getItem('portfolio.mobileNotice')
      if (!noticeDismissed) {
        setIsOpen(true)
      }
    } catch (_) {
      setIsOpen(true)
    }
  }, [])

  // Auto-focus primary button on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (primaryBtnRef.current) {
          primaryBtnRef.current.focus()
        }
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  // Focus trap & Esc to close
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleDismiss()
        return
      }

      if (e.key === 'Tab') {
        const modal = modalRef.current
        if (!modal) return
        const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleDismiss = () => {
    setIsOpen(false)
    try {
      sessionStorage.setItem('portfolio.mobileNotice', 'dismissed')
    } catch (_) {}
  }

  const handleCopyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://rijvan.dev'
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } else if (navigator.share) {
        await navigator.share({
          title: "Rijvan's Portfolio",
          text: "Check out Rijvan's macOS Portfolio",
          url,
        })
      } else {
        const input = document.createElement('textarea')
        input.value = url
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch (_) {
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Rijvan's Portfolio",
            url,
          })
        } catch (e) {}
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="mobile-notice-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-notice-title"
      aria-describedby="mobile-notice-desc"
    >
      <div ref={modalRef} className="mobile-notice-card">
        {/* Laptop icon */}
        <div className="mobile-notice-icon-badge" aria-hidden="true">
          <i className="ri-macbook-line" />
        </div>

        <h2 id="mobile-notice-title" className="mobile-notice-title">
          Best experienced on desktop
        </h2>

        <p id="mobile-notice-desc" className="mobile-notice-desc">
          This portfolio is a desktop-style macOS interface. Open it on a laptop or computer for the full interactive experience.
        </p>

        <div className="mobile-notice-actions">
          <button
            ref={primaryBtnRef}
            type="button"
            className="mobile-notice-btn primary-btn"
            onClick={handleDismiss}
          >
            Continue on mobile
          </button>

          <button
            type="button"
            className="mobile-notice-btn secondary-btn"
            onClick={handleCopyLink}
          >
            {copied ? (
              <>
                <i className="ri-check-line" aria-hidden="true" /> Copied!
              </>
            ) : (
              <>
                <i className="ri-file-copy-line" aria-hidden="true" /> Copy link
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MobileDesktopModal
