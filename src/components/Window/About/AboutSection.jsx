import React from 'react'
import { PROFILE } from './profileData'

const AboutSection = () => {
  return (
    <section className="about-section about-overview-section" aria-label="About Me & Current Focus">
      <div className="section-title-wrap">
        <i className="ri-user-smile-line" aria-hidden="true" />
        <h2 className="section-title">About Me</h2>
      </div>

      {/* Professional Summary Quote Card */}
      {PROFILE.summary && (
        <div className="about-summary-box">
          <div className="summary-box-header">
            <i className="ri-quote-text" aria-hidden="true" />
            <span>Professional Summary</span>
          </div>
          <p className="summary-box-text">{PROFILE.summary}</p>
        </div>
      )}

      {/* Structured narrative cards communicating role, stack, passion, and direction */}
      <div className="about-narrative-grid">
        <div className="about-narrative-item">
          <div className="narrative-tag">
            <i className="ri-code-box-line" aria-hidden="true" />
            <span>Developer Profile</span>
          </div>
          <p className="narrative-text">{PROFILE.about.developerType}</p>
        </div>

        <div className="about-narrative-item">
          <div className="narrative-tag">
            <i className="ri-stack-line" aria-hidden="true" />
            <span>Core Technologies</span>
          </div>
          <p className="narrative-text">{PROFILE.about.technologies}</p>
        </div>

        <div className="about-narrative-item">
          <div className="narrative-tag">
            <i className="ri-heart-pulse-line" aria-hidden="true" />
            <span>What I Enjoy Building</span>
          </div>
          <p className="narrative-text">{PROFILE.about.enjoyBuilding}</p>
        </div>

        <div className="about-narrative-item">
          <div className="narrative-tag">
            <i className="ri-lightbulb-line" aria-hidden="true" />
            <span>Learning & Exploring</span>
          </div>
          <p className="narrative-text">{PROFILE.about.learningAndInterests}</p>
        </div>
      </div>

      {/* Current Focus section */}
      {PROFILE.currentFocus && (
        <div className="current-focus-wrapper">
          <div className="focus-heading">
            <i className="ri-radar-line" aria-hidden="true" />
            <h3 className="focus-title">Current Focus</h3>
          </div>

          <div className="focus-cards-grid">
            <div className="focus-card">
              <div className="focus-card-header">
                <span className="focus-badge building">
                  <i className="ri-hammer-line" aria-hidden="true" /> Building
                </span>
              </div>
              <p className="focus-card-text">{PROFILE.currentFocus.building}</p>
            </div>

            <div className="focus-card">
              <div className="focus-card-header">
                <span className="focus-badge learning">
                  <i className="ri-book-open-line" aria-hidden="true" /> Learning
                </span>
              </div>
              <p className="focus-card-text">{PROFILE.currentFocus.learning}</p>
            </div>

            <div className="focus-card">
              <div className="focus-card-header">
                <span className="focus-badge exploring">
                  <i className="ri-compass-3-line" aria-hidden="true" /> Exploring
                </span>
              </div>
              <p className="focus-card-text">{PROFILE.currentFocus.exploring}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default AboutSection
