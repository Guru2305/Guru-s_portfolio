import React from 'react';
import { Code, Palette, Lightbulb, Zap, ArrowUpRight, Cpu, UserCheck } from 'lucide-react';
import '../styles/About.css';

const services = [
  {
    icon: <Code size={26} />,
    title: 'Web Development',
    desc: 'Building responsive, accessible web interfaces with React, Next.js, and clean CSS architecture.',
    badge: 'CORE_DEV'
  },
  {
    icon: <Palette size={26} />,
    title: 'UI/UX Design',
    desc: 'Designing user flows, retro-modern UI systems, and interactive prototypes in Figma.',
    badge: 'VISUAL'
  },
  {
    icon: <Zap size={26} />,
    title: 'Performance & SEO',
    desc: 'Optimizing page load speed, SEO score, Lighthouse metrics, and smooth 60fps animations.',
    badge: 'SPEED'
  },
  {
    icon: <Lightbulb size={26} />,
    title: 'Creative Strategy',
    desc: 'Translating business goals into strategic product design and memorable user journeys.',
    badge: 'STRATEGY'
  }
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="retro-window about-window">
        {/* Window Header */}
        <div className="window-header">
          <div className="window-controls">
            <span className="window-dot close"></span>
            <span className="window-dot min"></span>
            <span className="window-dot max"></span>
          </div>
          <div className="window-title">
            <UserCheck size={14} />
            <span>System_Info.app — About_Me.dmg</span>
          </div>
          <div className="window-badge">
            <span>TYPE: BIO_CARD</span>
          </div>
        </div>

        {/* Window Body */}
        <div className="window-body">
          <div className="section-header">
            <span className="section-subtitle">System Info</span>
            <h2 className="section-title">About Me & Core Services</h2>
            <p className="section-desc">
              Bridging design and engineering to build memorable, high-performance web applications.
            </p>
          </div>

          <div className="retro-bento-grid">
            {/* Biography Card */}
            <div className="retro-card bio-card">
              <div className="retro-card-header">
                <Cpu size={18} />
                <span>BIOGRAPHY.TXT</span>
              </div>
              <div className="bio-content">
                <h3>Who I Am</h3>
                <p>
                  I am a Web Developer and UI/UX Designer dedicated to crafting digital products that balance aesthetic precision with clean, scalable code. Over the past two years, I have specialized in translating ideas and Figma designs into pixel-perfect web applications.
                </p>
                <p>
                  My technical domain spans React, JavaScript, modern CSS, and full-stack API integration. Every project is built for speed, usability, and visual delight.
                </p>
                <div className="bio-footer-bar">
                  <span className="bio-location-tag">LOCATION: VELLORE, INDIA</span>
                  <a href="#contact" className="retro-link-btn">
                    <span>Contact Me</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Services Cards */}
            {services.map((service) => (
              <div key={service.title} className="retro-card service-card">
                <div className="retro-card-header">
                  <div className="service-icon">{service.icon}</div>
                  <span className="service-badge">{service.badge}</span>
                </div>
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
            ))}

            {/* Design Philosophy Card */}
            <div className="retro-card philosophy-card">
              <div className="retro-card-header">
                <span>PHILOSOPHY.LOG</span>
              </div>
              <h4>Invisible Design</h4>
              <p className="philosophy-quote">
                "Great design solves problems effortlessly. It feels intuitive, responsive, and delightful at every click."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
