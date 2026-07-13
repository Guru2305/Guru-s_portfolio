import React from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
  const handleScrollTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Background Ambient Glows */}
      <div className="hero-bg-glow glow-1"></div>
      <div className="hero-bg-glow glow-2"></div>
      <div className="hero-grid-lines"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tagline fade-in-up">
            <span className="bullet"></span> Available for Freelance & Full-time
          </div>
          
          <h1 className="hero-title fade-in-up delay-1">
            Web Developer & <br />
            <span className="gradient-text">UI/UX Designer</span>
          </h1>

          <p className="hero-description fade-in-up delay-2">
            I craft high-performance, accessible web applications and immersive digital interfaces. 
            Blending technical rigor with visual excellence to create memorable online experiences.
          </p>

          <div className="hero-buttons fade-in-up delay-3">
            <button onClick={() => handleScrollTo('work')} className="btn btn-primary">
              Selected Work <ArrowUpRight size={18} />
            </button>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FileText size={18} /> Download CV
            </a>
          </div>

          <div className="hero-stats fade-in-up delay-4">
            <div className="stat-item">
              <span className="stat-num">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="divider"></div>
            <div className="stat-item">
              <span className="stat-num">4+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="divider"></div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
