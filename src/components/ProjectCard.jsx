import React from 'react';
import { ExternalLink, Eye, Monitor } from 'lucide-react';
import '../styles/ProjectCard.css';

const ProjectCard = ({ project, index }) => {
  return (
    <div className="retro-project-card">
      {/* Mini Window Bar for Card */}
      <div className="card-window-bar">
        <div className="window-controls">
          <span className="window-dot close"></span>
          <span className="window-dot min"></span>
          <span className="window-dot max"></span>
        </div>
        <div className="card-window-filename">
          <Monitor size={12} />
          <span>{project.title.toLowerCase().replace(/\s+/g, '_')}.app</span>
        </div>
      </div>

      {/* Retro Thumbnail Banner */}
      <div className="project-thumbnail" style={{ background: project.gradient }}>
        {project.image ? (
          <img src={project.image} alt={project.title} className="project-card-full-image" />
        ) : (
          <div className="mockup-screen-preview">
            <div className="screen-line line-1"></div>
            <div className="screen-line line-2"></div>
            <div className="screen-blocks">
              <div className="block"></div>
              <div className="block"></div>
              <div className="block"></div>
            </div>
          </div>
        )}

        <div className="mockup-header-bar">
          <span className="address-bar">https://{project.title.toLowerCase().replace(/\s+/g, '')}.dev</span>
        </div>
      </div>

      {/* Info Content */}
      <div className="project-info">
        <div className="project-category-row">
          <span className="category-pill">{project.category.toUpperCase()}</span>
        </div>

        <h3 className="project-title-text">{project.title}</h3>
        <p className="project-description-text">{project.description}</p>

        <div className="tags">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="tag-pill">{tag}</span>
          ))}
        </div>

        <div className="card-actions">
          <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="btn-retro btn-retro-primary card-action-btn">
            <ExternalLink size={14} />
            <span>Launch Live</span>
          </a>
          {project.designUrl && (
            <a href={project.designUrl} target="_blank" rel="noreferrer" className="btn-retro btn-retro-secondary card-action-btn">
              <Eye size={14} />
              <span>Preview</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
