import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate API request
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="section-header reveal-on-scroll">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-desc">
            Have a project in mind, want to discuss a job opportunity, or just want to say hi? Shoot me a message!
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details */}
          <div className="contact-info reveal-on-scroll">
            <h3 className="info-title">Contact Information</h3>
            <p className="info-intro">
              Feel free to reach out. I am open to discussing new projects, design systems, and creative engineering opportunities.
            </p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div className="info-text">
                  <span>Email Me</span>
                  <a href="mailto:thailashguru8@gmail.com">thailashguru8@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div className="info-text">
                  <span>Location</span>
                  <p>Vellore, Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            <div className="social-links-container">
              <h4>Follow My Work</h4>
              <div className="social-links">
                <a href="https://github.com/Guru2305" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/thailash-guru/" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-card reveal-on-scroll" style={{ transitionDelay: '0.15s' }}>
            {formStatus === 'success' ? (
              <div className="success-screen">
                <div className="success-icon-box">
                  <CheckCircle2 size={48} />
                </div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I'll get back to you within 24 hours.</p>
                <button onClick={() => setFormStatus('idle')} className="btn btn-primary">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <input 
                    type="text" 
                    id="name"
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder=" " 
                  />
                  <label htmlFor="name">Your Name</label>
                </div>

                <div className="form-group">
                  <input 
                    type="email" 
                    id="email"
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder=" " 
                  />
                  <label htmlFor="email">Your Email</label>
                </div>

                <div className="form-group">
                  <textarea 
                    id="message"
                    name="message" 
                    rows="5" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                    placeholder=" "
                  ></textarea>
                  <label htmlFor="message">Your Message</label>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={formStatus === 'submitting'}
                >
                  {formStatus === 'submitting' ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
