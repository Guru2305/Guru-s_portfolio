import React from 'react';
import { Code, Palette, Lightbulb, Zap, ArrowUpRight } from 'lucide-react';
import '../styles/About.css';

const services = [
  {
    icon: <Code size={30} />,
    title: 'Web Development',
    desc: 'Building high-performance, responsive interfaces using React, Next.js, and modern CSS.',
    class: 'bento-dev'
  },
  {
    icon: <Palette size={30} />,
    title: 'UI/UX Design',
    desc: 'Designing intuitive user flows, detailed wireframes, and beautiful UI mockups in Figma.',
    class: 'bento-design'
  },
  {
    icon: <Zap size={30} />,
    title: 'Optimization',
    desc: 'Ensuring ultra-fast page load times, SEO audits, and smooth 60fps micro-animations.',
    class: 'bento-perf'
  },
  {
    icon: <Lightbulb size={30} />,
    title: 'Creative Strategy',
    desc: 'Translating complex client requirements into clean, strategic digital solutions.',
    class: 'bento-creative'
  }
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-header reveal-on-scroll">
          <span className="section-subtitle">Introduction</span>
          <h2 className="section-title">About Me & Services</h2>
          <p className="section-desc">
            A developer who designs, and a designer who codes. Here is how I can help bring your digital vision to life.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {/* Main Bio Card */}
          <div className="bento-card bento-bio reveal-on-scroll">
            <span className="badge">Biography</span>
            <h3>Who I Am</h3>
            <p>
              I am a passionate developer and UI/UX designer with a unique blend of technical expertise and creative vision. My goal is to build digital experiences that feel natural, intuitive, and effortless.
            </p>
            <p>
              With over 2 years of hands-on experience, I bridge the gap between design concepts and robust engineering. I build with pixel-perfection and clean code principles.
            </p>
            <div className="bio-footer">
              <span className="location">Based in Vellore, Tamil Nadu, India</span>
              <a href="#contact" className="learn-more">
                Work together <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Service Cards */}
          {services.map((service, index) => (
            <div 
              key={service.title} 
              className={`bento-card ${service.class} reveal-on-scroll`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="icon-box">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
            </div>
          ))}

          {/* Dynamic Interactive Card (Fun Fact or Stats) */}
          <div className="bento-card bento-metric reveal-on-scroll" style={{ transitionDelay: '0.4s' }}>
            <span className="badge">Philosophy</span>
            <h4>Invisible Design</h4>
            <p className="philosophy-quote">
              "Good design is invisible. It does not distract the user, but guides them seamlessly to their goal."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
