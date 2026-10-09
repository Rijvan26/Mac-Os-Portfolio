import React from 'react'
import { PROFILE } from './profileData'

const SkillsSection = () => {
  const skillCategories = Object.entries(PROFILE.skills)

  return (
    <section className="about-section about-skills-section" aria-label="Technical Skills">
      <div className="section-title-wrap">
        <i className="ri-code-s-slash-line" aria-hidden="true" />
        <h2 className="section-title">Technical Skills</h2>
      </div>

      <div className="skills-categories-grid">
        {skillCategories.map(([key, group]) => (
          <div key={key} className={`skills-group-card group-${key}`}>
            <div className="skills-group-header">
              <span className={`group-icon ${key}-icon`}>
                <i className={group.icon} aria-hidden="true" />
              </span>
              <div className="group-title-col">
                <h3 className="group-title">{group.category}</h3>
                <span className="group-sub">{group.subtitle}</span>
              </div>
            </div>

            <div className="skills-badge-list" role="list">
              {group.items.map((skill) => (
                <div key={skill.name} className="skill-pill" role="listitem">
                  <span className="skill-name">{skill.name}</span>
                  {skill.level && (
                    <span className="skill-level" aria-label={`Proficiency: ${skill.level}`}>
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
