import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Lock, LogOut, Terminal } from 'lucide-react';

const Navbar = ({ activeSection, setActiveSection, isAdmin, onLogout, onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar-container ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-content">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => handleLinkClick('home')}>
          <Terminal size={22} className="logo-icon" />
          <span>Dev<span className="logo-accent">Portfolio</span></span>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`nav-item ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
          
          {isAdmin ? (
            <>
              <button onClick={() => setActiveSection('admin')} className={`nav-item nav-admin-btn ${activeSection === 'admin' ? 'active' : ''}`}>
                <Code size={16} /> Admin Console
              </button>
              <button onClick={onLogout} className="logout-btn" title="Logout admin">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button onClick={onOpenAdmin} className="admin-trigger-btn" title="Admin access">
              <Lock size={15} /> Admin Login
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="navbar-mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="navbar-mobile-menu glass-panel fade-in">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`mobile-nav-item ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
          {isAdmin ? (
            <>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection('admin');
                }}
                className={`mobile-nav-item admin-mob ${activeSection === 'admin' ? 'active' : ''}`}
              >
                <Code size={16} style={{ marginRight: '8px' }} /> Admin Panel
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="mobile-nav-item logout-mob"
              >
                <LogOut size={16} style={{ marginRight: '8px' }} /> Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenAdmin();
              }}
              className="mobile-nav-item admin-login-mob"
            >
              <Lock size={16} style={{ marginRight: '8px' }} /> Admin Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
