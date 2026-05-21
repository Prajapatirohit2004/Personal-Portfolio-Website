import React, { useState } from 'react';
import axios from 'axios';
import { Mail, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 20 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, text: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.email.trim()) return "Email is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return "Please enter a valid email address.";
    if (!formData.message.trim()) return "Message cannot be empty.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setStatus({ type: 'error', text: errorMsg });
      return;
    }

    setLoading(true);
    setStatus({ type: null, text: '' });

    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus({ 
        type: 'success', 
        text: 'Thank you! Your message has been submitted successfully. I will get back to you soon.' 
      });
      // Clear form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      console.error("Failed to submit contact message", err);
      setStatus({ 
        type: 'error', 
        text: 'Failed to send message. Please ensure the backend server is running and try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-container section-padding">
      <div className="section-header">
        <span className="section-subtitle">Reach Out</span>
        <h2 className="section-title gradient-text">Contact Me</h2>
      </div>

      <div className="contact-grid">
        {/* Left Column: Contact info cards */}
        <div className="contact-info-cards">
          <div className="info-card glass-panel fade-in">
            <Mail className="info-card-icon" size={24} />
            <div className="info-card-details">
              <h4>Email</h4>
              <p>rohit.prajapati@gmail.com</p>
            </div>
          </div>

          <div className="info-card glass-panel fade-in" style={{ animationDelay: '0.1s' }}>
            <MapPin className="info-card-icon" size={24} />
            <div className="info-card-details">
              <h4>Location</h4>
              <p>Bhubaneswar, Odisha, India</p>
            </div>
          </div>

          <div className="social-links-card glass-panel fade-in" style={{ animationDelay: '0.2s' }}>
            <h4>Connect with me</h4>
            <div className="social-links-icons">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon-btn">
                <GithubIcon size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon-btn">
                <LinkedinIcon size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon-btn">
                <TwitterIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="contact-form-wrapper glass-panel fade-in">
          <form onSubmit={handleSubmit} className="contact-form">
            <h3 className="form-title">Send a Message</h3>
            
            {status.text && (
              <div className={`form-status-alert ${status.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                {status.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                <span>{status.text}</span>
              </div>
            )}

            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject"
                name="subject" 
                value={formData.subject} 
                onChange={handleChange}
                placeholder="Collaboration Opportunity"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message"
                name="message" 
                rows="5"
                value={formData.message} 
                onChange={handleChange}
                placeholder="Write your message here..."
                className="form-input form-textarea"
              ></textarea>
            </div>

            <button type="submit" disabled={loading} className="form-submit-btn">
              {loading ? (
                <>
                  <div className="btn-spinner"></div> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
