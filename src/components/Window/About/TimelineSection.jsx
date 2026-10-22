import React from 'react'
import { PROFILE } from './profileData'

const TimelineSection = () => {
  return (
    <section className="about-section about-timeline-section" aria-label="Experience and Journey">
      <div className="section-title-wrap">
        <i className="ri-history-line" aria-hidden="true" />
        <h2 className="section-title">Experience & Journey</h2>
      </div>

      {/* Vertical Timeline */}
      <div className="timeline-container" role="list">
        {PROFILE.experience.map((exp, idx) => (
          <div key={idx} className="timeline-item" role="listitem">
            <div className="timeline-marker" aria-hidden="true">
              <span className="marker-dot" />
              {idx < PROFILE.experience.length - 1 && <span className="marker-line" />}
            </div>

            <div className="timeline-content-card">
              {/* Date */}
              <div className="timeline-period-badge">
                <i className="ri-calendar-line" aria-hidden="true" />
                <span>{exp.period}</span>
              </div>

              {/* Role & Milestone */}
              <div className="timeline-header-row">
                <div className="timeline-role-col">
                  <h3 className="timeline-role">{exp.role}</h3>
                  <div className="timeline-company-row">
                    <span className="timeline-company">{exp.company}</span>
                    {exp.type && <span className="timeline-team-badge">{exp.type}</span>}
                  </div>
                </div>
              </div>

              {/* Short factual description */}
              <ul className="timeline-bullet-list">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="timeline-bullet-item">
                    <i className="ri-check-line" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Academic Background, Certifications & Honors */}
      <div className="timeline-sub-grid">
        {/* Education */}
        {PROFILE.education && PROFILE.education.length > 0 && (
          <div className="sub-grid-card">
            <div className="sub-grid-header">
              <i className="ri-graduation-cap-line" aria-hidden="true" />
              <h3 className="sub-grid-title">Academic Background</h3>
            </div>
            <div className="sub-grid-items">
              {PROFILE.education.map((edu, idx) => (
                <div key={idx} className="sub-item">
                  <div className="sub-item-top">
                    <span className="sub-item-name">{edu.institution}</span>
                    <span className="sub-item-score">{edu.score}</span>
                  </div>
                  <span className="sub-item-degree">{edu.degree}</span>
                  <span className="sub-item-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {PROFILE.certifications && PROFILE.certifications.length > 0 && (
          <div className="sub-grid-card">
            <div className="sub-grid-header">
              <i className="ri-award-line" aria-hidden="true" />
              <h3 className="sub-grid-title">Certifications</h3>
            </div>
            <div className="sub-grid-items">
              {PROFILE.certifications.map((cert, idx) => (
                <div key={idx} className="sub-item">
                  <div className="sub-item-top">
                    <span className="sub-item-name">{cert.title}</span>
                    <span className="sub-item-score">{cert.status || 'Verified'}</span>
                  </div>
                  <span className="sub-item-degree">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Competitive Achievements */}
        {PROFILE.achievements && PROFILE.achievements.length > 0 && (
          <div className="sub-grid-card">
            <div className="sub-grid-header">
              <i className="ri-trophy-line" aria-hidden="true" />
              <h3 className="sub-grid-title">Hackathons & Honors</h3>
            </div>
            <div className="sub-grid-items">
              {PROFILE.achievements.map((ach, idx) => (
                <div key={idx} className="sub-item">
                  <div className="sub-item-top">
                    <span className="sub-item-name">{ach.title}</span>
                    <span className="sub-item-rank">{ach.rank}</span>
                  </div>
                  <span className="sub-item-degree">{ach.project}</span>
                  <span className="sub-item-prize">{ach.prize}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default TimelineSection
