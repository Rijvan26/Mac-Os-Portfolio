import React, { useState, useEffect } from 'react'
import Macwindow from './Window/Macwindow'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atomOneDark, atomOneLight } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import ProfileHeader from './Window/About/ProfileHeader'
import AboutSection from './Window/About/AboutSection'
import SkillsSection from './Window/About/SkillsSection'
import TimelineSection from './Window/About/TimelineSection'
import ResumeSection from './Window/About/ResumeSection'
import ContactSection from './Window/About/ContactSection'
import './note.scss'

const Note = ({
  windowName = 'note',
  setWindowState,
  toggleMaximize,
  isMaximized,
  isMinimized,
  isFocused,
  zIndex,
  bringToFront,
  ...rest
}) => {
  const [activeTab, setActiveTab] = useState('profile') // 'profile' | 'code'
  const [markdown, setMarkdown] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Fetch raw Note.txt config for the code view tab
  useEffect(() => {
    fetch('/Note.txt')
      .then((res) => res.text())
      .then((text) => setMarkdown(text))
      .catch((err) => console.error('Failed to load Note.txt', err))
  }, [])

  // Detect dark mode for syntax highlighter
  useEffect(() => {
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme')
      setIsDarkMode(theme !== 'light')
    }
    checkTheme()

    const observer = new MutationObserver(checkTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  const handleOpenResume = () => {
    if (setWindowState) {
      setWindowState((prev) => ({
        ...prev,
        resume: true,
        resumeMinimized: false,
      }))
      bringToFront?.('resume')
    } else {
      window.open('./resume.pdf', '_blank')
    }
  }

  return (
    <Macwindow
      windowName={windowName}
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      isMinimized={isMinimized}
      isFocused={isFocused}
      zIndex={zIndex}
      bringToFront={bringToFront}
      width="54rem"
      height="36rem"
      title="About Me — Developer Profile"
      {...rest}
    >
      <div className="about-window-container">
        {/* macOS Style Window Sub-Toolbar */}
        <div className="about-toolbar" role="toolbar" aria-label="Profile View Mode">
          <div className="about-toolbar-left">
            {/* View Mode Segmented Switcher */}
            <div className="macos-segmented-control" role="tablist" aria-label="View format">
              <button
                type="button"
                role="tab"
                id="tab-profile"
                aria-selected={activeTab === 'profile'}
                aria-controls="panel-profile"
                className={`segmented-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <i className="ri-user-line" aria-hidden="true" />
                <span>Profile</span>
              </button>
              <button
                type="button"
                role="tab"
                id="tab-code"
                aria-selected={activeTab === 'code'}
                aria-controls="panel-code"
                className={`segmented-btn ${activeTab === 'code' ? 'active' : ''}`}
                onClick={() => setActiveTab('code')}
              >
                <i className="ri-code-line" aria-hidden="true" />
                <span>profile.config.ts</span>
              </button>
            </div>
          </div>

          <div className="about-toolbar-right">
            <button
              type="button"
              className="about-toolbar-btn"
              onClick={handleOpenResume}
              title="Open Resume Application"
            >
              <i className="ri-file-pdf-line" aria-hidden="true" />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>

        {/* Tab Body */}
        {activeTab === 'profile' ? (
          <div
            className="about-scroll-body"
            role="tabpanel"
            id="panel-profile"
            aria-labelledby="tab-profile"
          >
            {/* Profile Header (Compact, Full-Width) */}
            <ProfileHeader onOpenResume={handleOpenResume} />

            {/* Two-Column Responsive Grid on Desktop */}
            <div className="about-grid-layout">
              {/* Left Column (Primary: Narrative, Current Focus, Timeline) */}
              <div className="about-grid-col about-col-primary">
                <AboutSection />
                <TimelineSection />
              </div>

              {/* Right Column (Secondary: Skills, Resume Card, Contact) */}
              <div className="about-grid-col about-col-secondary">
                <SkillsSection />
                <ResumeSection onOpenResume={handleOpenResume} />
                <ContactSection />
              </div>
            </div>
          </div>
        ) : (
          <div
            className="about-raw-code-body"
            role="tabpanel"
            id="panel-code"
            aria-labelledby="tab-code"
          >
            <div className="code-view-banner">
              <span className="code-file-tag">
                <i className="ri-file-code-line" aria-hidden="true" /> public/Note.txt
              </span>
              <span className="code-lang-tag">TypeScript Configuration</span>
            </div>
            {markdown ? (
              <SyntaxHighlighter
                language="typescript"
                style={isDarkMode ? atomOneDark : atomOneLight}
                customStyle={{
                  margin: 0,
                  padding: '18px 20px',
                  background: 'transparent',
                  fontSize: '13px',
                  lineHeight: '1.65',
                  fontFamily: 'SF Mono, Menlo, Monaco, Consolas, monospace',
                }}
              >
                {markdown}
              </SyntaxHighlighter>
            ) : (
              <div className="code-loading-wrap">
                <i className="ri-loader-4-line spinner-icon" aria-hidden="true" />
                <span>Loading profile.config.ts...</span>
              </div>
            )}
          </div>
        )}
      </div>
    </Macwindow>
  )
}

export default Note