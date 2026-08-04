import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, Heart, Terminal } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="mac-footer-dock">
      <div className="footer-dock-container">
        <div className="dock-left">
          <div className="system-pill">
            <Terminal size={14} />
            <span>ThailashOS v2.4</span>
          </div>
          <span className="dock-copy">
            &copy; {new Date().getFullYear()} Thailash Guru. All rights reserved.
          </span>
        </div>

        <div className="dock-center">
          <span className="dock-heart">
            Made with <Heart size={13} className="heart-icon" /> for the web
          </span>
        </div>

        <div className="dock-right">
          <a href="https://github.com/Guru2305" target="_blank" rel="noreferrer" className="dock-btn" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/thailash-guru/" target="_blank" rel="noreferrer" className="dock-btn" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          {showScrollTop && (
            <button onClick={scrollToTop} className="dock-btn scroll-btn" aria-label="Scroll Top">
              <ArrowUp size={16} />
              <span>TOP</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
