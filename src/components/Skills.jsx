import React from 'react';
import { Sliders, CheckSquare, Terminal } from 'lucide-react';
import '../styles/Skills.css';

const skillsData = {
  'Frontend Architecture': [
    { name: 'React / Next.js', level: '95%', detail: 'SPA, SSR, Custom Hooks' },
    { name: 'JavaScript (ES6+)', level: '90%', detail: 'Async Scripting & DOM Logic' },
    { name: 'CSS3 & Modern Layouts', level: '95%', detail: 'Flexbox, Grid, Retro Aesthetics' },
    { name: 'TypeScript', level: '85%', detail: 'Type Safety & Interfaces' },
    { name: 'Vite & Tooling', level: '88%', detail: 'Build Pipelines & Dev Server' }
  ],
  'Backend & Database': [
    { name: 'Node.js & Express', level: '85%', detail: 'RESTful APIs & Middleware' },
    { name: 'MongoDB', level: '80%', detail: 'NoSQL Schemas & Mongoose' },
    { name: 'Firebase & Supabase', level: '82%', detail: 'Auth & Cloud Datastores' }
  ],
  'UI/UX Design Systems': [
    { name: 'Figma & Vector Design', level: '92%', detail: 'Prototypes, Wireframes, CIP' },
    { name: 'Design Systems & Tokens', level: '90%', detail: 'Typography, Colors, Spacing' },
    { name: 'Interactive Micro-Animations', level: '88%', detail: 'Keyframe & Hover Interactions' }
  ]
};

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="retro-window skills-window">
        {/* Window Header */}
        <div className="window-header">
          <div className="window-controls">
            <span className="window-dot close"></span>
            <span className="window-dot min"></span>
            <span className="window-dot max"></span>
          </div>
          <div className="window-title">
            <Sliders size={14} />
            <span>Control_Panel — System_Specs.cfg</span>
          </div>
          <div className="window-badge">
            <span>DRIVER: OK</span>
          </div>
        </div>

        {/* Window Body */}
        <div className="window-body">
          <div className="section-header">
            <span className="section-subtitle">System Capabilities</span>
            <h2 className="section-title">Technical Skills & Tooling</h2>
            <p className="section-desc">
              Hardware and software stack powering responsive apps and creative interfaces.
            </p>
          </div>

          <div className="skills-retro-grid">
            {Object.entries(skillsData).map(([category, skillsList]) => (
              <div key={category} className="skills-panel-card">
                <div className="panel-header-strip">
                  <Terminal size={14} />
                  <span>{category.toUpperCase()}</span>
                </div>
                <div className="panel-body-list">
                  {skillsList.map(skill => (
                    <div key={skill.name} className="skill-meter-row">
                      <div className="meter-info-top">
                        <span className="skill-title-name">
                          <CheckSquare size={13} className="check-icon" />
                          {skill.name}
                        </span>
                        <span className="skill-level-text">{skill.level}</span>
                      </div>
                      <div className="skill-bar-container">
                        <div className="skill-bar-fill" style={{ width: skill.level }}></div>
                      </div>
                      <span className="skill-detail-sub">{skill.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
