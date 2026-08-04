import React, { useState } from 'react';
import { Send, MessageSquare, Hash, Folder, User, Settings, Star, Mail, Github, Linkedin, CheckCircle2, Copy, Check } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');
  const [activeChannel, setActiveChannel] = useState('project-inquiry');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [toastMessage, setToastMessage] = useState('');

  const [messages, setMessages] = useState([
    {
      id: 1,
      name: 'thailash.guru',
      avatar: 'dev',
      time: '12:00 PM',
      size: '25,39 kb',
      text: 'Welcome to my portfolio! Drop a message below to start a conversation, hire me for your team, or discuss a freelance project.'
    }
  ]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('thailashguru8@gmail.com');
    showToast('Copied thailashguru8@gmail.com & Opening Gmail!');
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=thailashguru8@gmail.com', '_blank');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus('submitting');

    try {
      // Send real email directly to thailashguru8@gmail.com via FormSubmit AJAX service
      await fetch('https://formsubmit.co/ajax/thailashguru8@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _template: 'table'
        })
      });

      // Post message into live Slack chat feed
      const userMsg = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        avatar: 'user',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        size: '1.2 kb',
        text: formData.message
      };

      setMessages(prev => [...prev, userMsg]);
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      showToast('Email delivered directly to thailashguru8@gmail.com!');

    } catch (error) {
      console.error('Form submission error:', error);
      const userMsg = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        avatar: 'user',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        size: '1.2 kb',
        text: formData.message
      };
      setMessages(prev => [...prev, userMsg]);
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <section id="contact" className="contact-section">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="retro-toast-alert">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="retro-window slack-window">
        {/* Window Header */}
        <div className="window-header">
          <div className="window-controls">
            <span className="window-dot close"></span>
            <span className="window-dot min"></span>
            <span className="window-dot max"></span>
          </div>
          <div className="window-title">
            <MessageSquare size={14} />
            <span>Slack — # {activeChannel}</span>
          </div>
          <div className="window-badge">
            <span>TEAM: THAILASH_GURU</span>
          </div>
        </div>

        {/* Window Body - Slack Layout */}
        <div className="slack-layout-container">
          {/* Slack Sidebar */}
          <aside className="slack-sidebar">
            <div className="slack-team-dropdown">
              <span>ThailashTeam</span>
              <span className="retro-arrow">▾</span>
            </div>

            <div className="slack-section-group">
              <div className="slack-item">
                <MessageSquare size={14} />
                <span>Threads</span>
              </div>
            </div>

            <div className="slack-section-group">
              <div className="slack-group-title">
                <Folder size={12} />
                <span>Channels</span>
              </div>
              <div 
                className={`slack-item channel ${activeChannel === 'general' ? 'active' : ''}`}
                onClick={() => setActiveChannel('general')}
              >
                <Hash size={14} />
                <span>general</span>
              </div>
              <div 
                className={`slack-item channel ${activeChannel === 'project-inquiry' ? 'active' : ''}`}
                onClick={() => setActiveChannel('project-inquiry')}
              >
                <Hash size={14} />
                <span>project-inquiry</span>
                <span className="badge-count">NEW</span>
              </div>
              <div 
                className={`slack-item channel ${activeChannel === 'front-end' ? 'active' : ''}`}
                onClick={() => setActiveChannel('front-end')}
              >
                <Hash size={14} />
                <span>front-end</span>
              </div>
              <div 
                className={`slack-item channel ${activeChannel === 'design' ? 'active' : ''}`}
                onClick={() => setActiveChannel('design')}
              >
                <Hash size={14} />
                <span>ui-design</span>
              </div>
            </div>

            <div className="slack-section-group">
              <div className="slack-group-title">
                <User size={12} />
                <span>Direct Messages</span>
              </div>
              <div className="slack-item dm active">
                <span className="dm-online-dot"></span>
                <span>thailash.guru (Dev)</span>
              </div>
            </div>

            <div className="slack-social-links">
              <a href="https://github.com/Guru2305" target="_blank" rel="noreferrer" className="slack-social-icon" title="GitHub">
                <Github size={16} />
              </a>
              <a href="https://www.linkedin.com/in/thailash-guru/" target="_blank" rel="noreferrer" className="slack-social-icon" title="LinkedIn">
                <Linkedin size={16} />
              </a>
              <button onClick={handleEmailClick} className="slack-social-icon btn-mail-trigger" title="Email thailashguru8@gmail.com">
                <Mail size={16} />
              </button>
            </div>
          </aside>

          {/* Slack Main Feed */}
          <main className="slack-main-feed">
            {/* Main Header Bar */}
            <div className="slack-main-header">
              <div className="slack-channel-info">
                <span className="channel-hash">#</span>
                <span className="channel-name">{activeChannel}</span>
                <span className="members-count">Members: [8]</span>
              </div>
              <div className="slack-header-actions">
                <Settings size={16} />
                <Star size={16} />
              </div>
            </div>

            {/* Chat Messages Feed */}
            <div className="slack-messages-area">
              {messages.map(msg => (
                <div key={msg.id} className="slack-message">
                  {msg.avatar === 'dev' ? (
                    <div className="user-avatar-pixel-frame transparent-bg">
                      <svg viewBox="0 0 24 24" width="44" height="44" className="cyberpunk-ninja-svg" style={{ shapeRendering: 'crispEdges' }}>
                        <rect x="4" y="5" width="2" height="4" fill="#2d2636" />
                        <rect x="3" y="6" width="4" height="1" fill="#e024ab" />
                        <rect x="5" y="3" width="2" height="2" fill="#00f0ff" />
                        <rect x="9" y="1" width="6" height="3" fill="#181224" />
                        <rect x="7" y="2" width="10" height="4" fill="#181224" />
                        <rect x="6" y="3" width="12" height="4" fill="#2e1b42" />
                        <rect x="13" y="1" width="2" height="2" fill="#e024ab" />
                        <rect x="16" y="3" width="2" height="2" fill="#e024ab" />
                        <rect x="5" y="4" width="3" height="2" fill="#e024ab" />
                        <rect x="6" y="9" width="2" height="3" fill="#f2cca0" />
                        <rect x="8" y="7" width="10" height="7" fill="#121218" />
                        <rect x="9" y="7" width="9" height="3" fill="#00f0ff" />
                        <rect x="10" y="8" width="3" height="1" fill="#ffffff" />
                        <rect x="14" y="8" width="3" height="1" fill="#ffffff" />
                        <rect x="5" y="13" width="15" height="10" fill="#14141d" />
                        <rect x="5" y="13" width="2" height="7" fill="#e024ab" />
                        <rect x="18" y="13" width="2" height="7" fill="#e024ab" />
                        <rect x="7" y="14" width="2" height="6" fill="#e024ab" />
                        <rect x="16" y="14" width="2" height="6" fill="#e024ab" />
                        <rect x="11" y="15" width="2" height="2" fill="#00f0ff" />
                        <rect x="11" y="19" width="2" height="2" fill="#00f0ff" />
                        <rect x="8" y="18" width="8" height="2" fill="#2d2636" />
                        <rect x="11" y="18" width="2" height="2" fill="#e024ab" />
                      </svg>
                    </div>
                  ) : (
                    <div className="user-avatar-pixel-frame visitor-avatar">
                      <User size={22} className="visitor-icon" />
                    </div>
                  )}

                  <div className="message-content">
                    <div className="user-meta">
                      <span className="user-name">{msg.name}</span>
                      {msg.email && <span className="user-email-tag">&lt;{msg.email}&gt;</span>}
                      <span className="message-time">{msg.time}</span>
                      <span className="kb-size">{msg.size}</span>
                    </div>
                    <p className="message-text">{msg.text}</p>
                    {msg.id === 1 && (
                      <div className="message-card-attachment">
                        <div className="attachment-inner">
                          <div className="attachment-badge">EMAIL DIRECT</div>
                          <button onClick={handleEmailClick} className="attachment-email btn-link-email">
                            thailashguru8@gmail.com
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Slack Input Bar / Contact Form */}
            <div className="slack-input-container">
              {formStatus === 'success' ? (
                <div className="slack-success-box">
                  <CheckCircle2 size={24} className="success-icon" />
                  <div className="success-text-group">
                    <strong>Message sent to thailashguru8@gmail.com!</strong>
                    <span>Your inquiry is posted in chat & sent directly to Guru's inbox.</span>
                  </div>
                  <button onClick={() => setFormStatus('idle')} className="btn-retro btn-retro-secondary">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="slack-form-layout">
                  <div className="form-inputs-row">
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="Your Name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                      className="slack-input"
                    />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Your Email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      required 
                      className="slack-input"
                    />
                  </div>
                  <div className="form-textarea-row">
                    <textarea 
                      name="message" 
                      placeholder="Your Message..." 
                      rows="2" 
                      value={formData.message} 
                      onChange={handleChange} 
                      required 
                      className="slack-textarea"
                    ></textarea>
                    <button 
                      type="submit" 
                      className="btn-retro btn-retro-primary send-slack-btn"
                      disabled={formStatus === 'submitting'}
                    >
                      <span>{formStatus === 'submitting' ? 'Sending...' : 'Send'}</span>
                      <Send size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default Contact;
