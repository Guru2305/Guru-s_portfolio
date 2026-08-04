import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Terminal, Clock } from 'lucide-react';
import '../styles/Header.css';

const Header = ({ theme, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'work', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="mac-system-bar">
      <div className="system-bar-container">
        {/* Left Side: System Icon & Menu */}
        <div className="system-bar-left">
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="system-logo">
            <Terminal size={18} />
            <span>Thailash-OS</span>
          </a>

          <nav className="desktop-menu">
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className={`menu-item ${activeSection === 'about' ? 'active' : ''}`}
            >
              /about
            </a>
            <a
              href="#work"
              onClick={(e) => handleNavClick(e, 'work')}
              className={`menu-item ${activeSection === 'work' ? 'active' : ''}`}
            >
              /projects
            </a>
            <a
              href="#skills"
              onClick={(e) => handleNavClick(e, 'skills')}
              className={`menu-item ${activeSection === 'skills' ? 'active' : ''}`}
            >
              /skills
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className={`menu-item ${activeSection === 'contact' ? 'active' : ''}`}
            >
              /slack_chat
            </a>
          </nav>
        </div>

        {/* Right Side: Status, Time & Controls */}
        <div className="system-bar-right">
          <div className="system-status-pill">
            <span className="status-dot"></span>
            <span className="status-text">AVAILABLE</span>
          </div>

          <div className="system-clock">
            <Clock size={14} />
            <span>{time || '12:00 PM'}</span>
          </div>

          <button
            onClick={toggleTheme}
            className="retro-theme-toggle"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? 'DARK' : 'LIGHT'}</span>
          </button>

          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <nav className="mobile-system-menu">
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>/about.dmg</a>
          <a href="#work" onClick={(e) => handleNavClick(e, 'work')}>/projects.folder</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')}>/system_specs</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>/slack_channel</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
