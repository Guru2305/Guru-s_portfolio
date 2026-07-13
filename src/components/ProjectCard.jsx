import React from 'react';
import { Palette, ExternalLink } from 'lucide-react';
import '../styles/ProjectCard.css';

const ProjectCard = ({ project, index }) => {
  return (
    <div 
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* High-fidelity Vector CSS Mockup */}
      <div className="project-thumbnail" style={{ background: project.gradient }}>
        <div className="mockup-device">
          <div className="mockup-header">
            <div className="mockup-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="mockup-address">
              guru.dev/{project.title.toLowerCase().replace(/\s+/g, '-')}
            </div>
          </div>
          
          <div className="mockup-body">
            {project.category === 'mobile' ? (
              <div className="mockup-mobile-shell">
                <div className="mockup-mobile-screen">
                  <div className="mockup-mobile-hero"></div>
                  <div className="mockup-mobile-list">
                    <div className="mockup-mobile-item"></div>
                    <div className="mockup-mobile-item"></div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mockup-dashboard">
                <div className="mockup-dash-sidebar"></div>
                <div className="mockup-dash-content">
                  <div className="mockup-dash-header"></div>
                  <div className="mockup-dash-grid">
                    <div className="mockup-dash-item"></div>
                    <div className="mockup-dash-item"></div>
                    <div className="mockup-dash-item"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project details */}
      <div className="project-info">
        <div className="project-meta">
          <span className="project-cat">{project.category}</span>
          <div className="project-links">
            <a href={project.designUrl} target="_blank" rel="noreferrer" className="proj-link-icon" aria-label="Design Case / UI Mockups">
              <Palette size={18} />
            </a>
            <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="proj-link-icon" aria-label="Live Website Production">
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
        
        <h3 className="project-title-text">{project.title}</h3>
        <p className="project-description-text">{project.description}</p>
        
        <div className="tags">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
