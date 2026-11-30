import React from 'react'
import { PROFILE } from './profileData'

const ProfileHeader = ({ onOpenResume }) => {
  return (
    <header className="about-profile-header" aria-label="Developer Profile Header">
      <div className="header-top-row">
        {/* Profile Avatar with Dissolve & Glitch on Hover */}
        <div className="profile-avatar-wrapper" aria-hidden="true">
          <div className="profile-avatar-glitch-container">
            <img src="/profile.jpg" alt={PROFILE.name} className="profile-avatar-img" />
            <div className="profile-avatar-dissolve-overlay" />
          </div>
          <span className="profile-status-indicator" title={PROFILE.status}>
            <span className="status-ping" />
            <span className="status-core" />
          </span>
        </div>

        {/* Identity & Status */}
        <div className="profile-identity">
          <div className="identity-title-row">
            <h1 className="profile-name">{PROFILE.name}</h1>
            <span className="profile-status-badge">
              <span className="badge-dot" />
              {PROFILE.status}
            </span>
          </div>

          <p className="profile-role">{PROFILE.title}</p>

          <div className="profile-meta-tags">
            {PROFILE.location && (
              <span className="meta-tag">
                <i className="ri-map-pin-2-line" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            )}
            <span className="meta-tag">
              <i className="ri-mac-line" aria-hidden="true" />
              <span>Full Stack Systems</span>
            </span>
          </div>
        </div>
      </div>

      {/* Short Introduction */}
      <p className="profile-summary">
        {PROFILE.about.developerType}
      </p>

      {/* Action Buttons */}
      <div className="profile-action-buttons" role="group" aria-label="Profile Quick Actions">
        {PROFILE.resumePath && (
          <button
            type="button"
            className="profile-btn resume-btn"
            onClick={onOpenResume}
            title="Open Interactive Resume Window"
          >
            <i className="ri-file-text-line" aria-hidden="true" />
            <span>Resume</span>
          </button>
        )}

        {PROFILE.githubUrl && (
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-btn link-btn"
            title="Visit GitHub Profile"
          >
            <i className="ri-github-fill" aria-hidden="true" />
            <span>GitHub</span>
            <i className="ri-external-link-line btn-ext" aria-hidden="true" />
          </a>
        )}

        {PROFILE.linkedinUrl && (
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-btn link-btn"
            title="Visit LinkedIn Profile"
          >
            <i className="ri-linkedin-fill" aria-hidden="true" />
            <span>LinkedIn</span>
            <i className="ri-external-link-line btn-ext" aria-hidden="true" />
          </a>
        )}

        {PROFILE.email && (
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=The%20message%20from%20portfolio`}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-btn email-btn"
            title="Send Email via Gmail"
          >
            <i className="ri-mail-send-line" aria-hidden="true" />
            <span>Email</span>
            <i className="ri-external-link-line btn-ext" aria-hidden="true" />
          </a>
        )}
      </div>
    </header>
  )
}

export default ProfileHeader
