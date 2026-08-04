import React from 'react';
import { ArrowUpRight, FileText, Terminal, Code2, Sparkles, Cpu, Activity } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
  const handleScrollTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="retro-window hero-window">
        {/* Window Header */}
        <div className="window-header">
          <div className="window-controls">
            <span className="window-dot close"></span>
            <span className="window-dot min"></span>
            <span className="window-dot max"></span>
          </div>
          <div className="window-title">
            <Terminal size={14} />
            <span>Thailash_Guru_v2.4.exe — System_7</span>
          </div>
          <div className="window-badge">
            <span>MEM: 64MB</span>
          </div>
        </div>

        {/* Window Body */}
        <div className="window-body hero-body">
          <div className="hero-grid">
            <div className="hero-text-side">
              <div className="retro-status-tag">
                <span className="status-indicator-blink"></span>
                <span>STATUS: AVAILABLE FOR FREELANCE & FULL-TIME</span>
              </div>

              <h1 className="hero-title">
                Creative Web Developer <br />
                <span className="retro-highlight">& UI/UX Designer</span>
              </h1>

              <p className="hero-description">
                Crafting high-performance, responsive web applications and retro-modern digital interfaces. 
                Combining clean code architecture with bold visual design.
              </p>

              <div className="hero-buttons">
                <button onClick={() => handleScrollTo('work')} className="btn-retro btn-retro-primary">
                  <span>Explore Work</span>
                  <ArrowUpRight size={18} />
                </button>
                <a href="#contact" onClick={() => handleScrollTo('contact')} className="btn-retro btn-retro-secondary">
                  <FileText size={18} />
                  <span>Slack Me</span>
                </a>
              </div>

              <div className="hero-retro-stats">
                <div className="stat-box">
                  <span className="stat-value">2+</span>
                  <span className="stat-title">YEARS EXP</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">6+</span>
                  <span className="stat-title">PROJECTS</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">100%</span>
                  <span className="stat-title">SATISFACTION</span>
                </div>
              </div>
            </div>

            {/* Right Side RETRO VIBE GRID ANIMATED AVATAR CARD */}
            <div className="hero-visual-side">
              <div className="pixel-avatar-card">
                <div className="card-top-strip">
                  <Code2 size={16} />
                  <span>DEV_AVATAR.SYS</span>
                  <span className="live-fps-badge">
                    <Activity size={12} />
                    <span>60 FPS</span>
                  </span>
                </div>

                {/* ANIMATED RETRO GRID CANVAS CONTAINER */}
                <div className="retro-grid-avatar-container">
                  {/* Moving perspective grid floor */}
                  <div className="animated-retro-grid"></div>
                  
                  {/* Glowing Horizon Line */}
                  <div className="retro-grid-horizon"></div>

                  {/* Animated Radar/Laser Scan Line */}
                  <div className="retro-scan-beam"></div>

                  {/* Vector Developer Animated Graphic */}
                  <div className="avatar-graphic-wrapper">
                    <svg viewBox="0 0 200 200" className="animated-avatar-svg">
                      <defs>
                        <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#df5645" />
                          <stop offset="100%" stopColor="#ebb134" />
                        </linearGradient>
                        <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b77c5" />
                          <stop offset="100%" stopColor="#48a058" />
                        </linearGradient>
                      </defs>

                      {/* Floating Code Icons Background Particles */}
                      <g className="floating-particles">
                        <text x="25" y="45" fill="#ebb134" fontSize="11" fontFamily="Space Grotesk" fontWeight="bold">&lt;code/&gt;</text>
                        <text x="145" y="40" fill="#3b77c5" fontSize="12" fontFamily="Space Grotesk" fontWeight="bold">&#123;JSX&#125;</text>
                        <text x="20" y="140" fill="#48a058" fontSize="11" fontFamily="Space Grotesk" fontWeight="bold">0101</text>
                        <text x="155" y="145" fill="#df5645" fontSize="12" fontFamily="Space Grotesk" fontWeight="bold">JS</text>
                      </g>

                      {/* Developer Silhouette & Headset/Visor */}
                      <g className="avatar-character">
                        {/* Body / Shoulders */}
                        <path d="M 50 180 C 50 145, 150 145, 150 180 Z" fill="url(#avatarGrad)" stroke="#231f1b" strokeWidth="4" />
                        
                        {/* Neck */}
                        <rect x="88" y="125" width="24" height="25" fill="#e6decb" stroke="#231f1b" strokeWidth="3" rx="2" />
                        
                        {/* Head */}
                        <rect x="70" y="65" width="60" height="68" fill="#faf6ec" stroke="#231f1b" strokeWidth="4" rx="16" />
                        
                        {/* Retro Cyber Glasses / HUD Visor */}
                        <rect x="74" y="85" width="52" height="20" fill="url(#visorGrad)" stroke="#231f1b" strokeWidth="3" rx="4" />
                        <line x1="78" y1="95" x2="122" y2="95" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 2" />

                        {/* Headset Strap */}
                        <path d="M 66 85 C 66 50, 134 50, 134 85" fill="none" stroke="#231f1b" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="68" cy="95" r="7" fill="#df5645" stroke="#231f1b" strokeWidth="3" />
                        <circle cx="132" cy="95" r="7" fill="#df5645" stroke="#231f1b" strokeWidth="3" />

                        {/* Smiling mouth */}
                        <path d="M 90 120 Q 100 128 110 120" fill="none" stroke="#231f1b" strokeWidth="3" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>

                  {/* Retro Tech Badges */}
                  <div className="retro-floating-chip chip-1">REACT_JS</div>
                  <div className="retro-floating-chip chip-2">UI_UX</div>
                  <div className="retro-floating-chip chip-3">FULLSTACK</div>

                  {/* CRT Scanline Overlay Effect */}
                  <div className="crt-scanline-overlay"></div>
                </div>

                <div className="card-footer-info">
                  <Terminal size={14} className="sparkle-icon" />
                  <span>{"const dev = new FullstackDeveloper({ status: 'ACTIVE' });"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
