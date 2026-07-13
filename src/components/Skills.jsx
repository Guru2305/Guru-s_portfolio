import React from 'react';
import '../styles/Skills.css';

const skillsData = {
  'Frontend Development': [
    { name: 'React / Next.js', detail: 'Component-driven SPA & SSR architectures' },
    { name: 'JavaScript', detail: 'Modern ES6+ logic and DOM scripting' },
    { name: 'TypeScript', detail: 'Type-safe codebase management' },
    { name: 'HTML5 & CSS3', detail: 'Semantic layouts and responsive styling' },
    { name: 'Vite & Webpack', detail: 'Project bundling and dev optimizations' }
  ],
  'Backend & DB': [
    { name: 'Node.js & Express', detail: 'RESTful API servers and middleware' },
    { name: 'MongoDB', detail: 'NoSQL schema design and query pipelines' },
    { name: 'Firebase', detail: 'Serverless datastores and authentication' }
  ],
  'UI/UX Design': [
    { name: 'Figma', detail: 'Visual prototypes and vector asset libraries' },
    { name: 'Wireframing & Flowcharts', detail: 'User task flows and page layouts' },
    { name: 'High-Fidelity Prototyping', detail: 'Interactive mockup behaviors' },
    { name: 'User Persona Research', detail: 'Conducting interviews and data audits' }
  ]
};

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="section-header reveal-on-scroll">
          <span className="section-subtitle">Expertise</span>
          <h2 className="section-title">Skills & Knowledge</h2>
          <p className="section-desc">
            An overview of the technologies, tools, and visual frameworks I leverage to design and deploy software.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skillsList], index) => (
            <div
              key={category}
              className="skills-category-card reveal-on-scroll"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <h3>{category}</h3>
              <div className="skills-badge-list">
                {skillsList.map(skill => (
                  <div key={skill.name} className="skill-badge-item">
                    <span className="badge-bullet"></span>
                    <div className="badge-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-detail">{skill.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
