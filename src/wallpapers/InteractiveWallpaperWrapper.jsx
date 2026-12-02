import React, { Suspense, lazy } from 'react'

const InteractiveWallpaper = lazy(() => import('../components/Wallpaper/InteractiveWallpaper'))

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 28% 35%, rgba(14, 165, 233, 0.14), transparent 55%), radial-gradient(circle at 74% 68%, rgba(124, 58, 237, 0.14), transparent 55%), var(--bg, #04050a)',
          }}
        />
      )
    }
    return this.props.children
  }
}

/**
 * InteractiveWallpaperWrapper
 * Integrates the Three.js Interactive WebGL background into the swappable wallpaper architecture.
 */
const InteractiveWallpaperWrapper = ({ paused = false }) => {
  return (
    <div
      className="wallpaper-root interactive-wallpaper-root"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        background: 'var(--bg, #04050a)',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Suspense fallback={null}>
          <InteractiveWallpaper paused={paused} />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}

export default InteractiveWallpaperWrapper
