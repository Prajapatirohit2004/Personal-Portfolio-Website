import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { ShieldCheck, Heart } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [token, setToken] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [refreshProjects, setRefreshProjects] = useState(0);

  // Check if token exists in localStorage on page load
  useEffect(() => {
    const storedToken = localStorage.getItem('portfolio_admin_token');
    if (storedToken) {
      setToken(storedToken);
      setIsAdmin(true);
    }
  }, []);

  // Listen to scroll to highlight active navigation link
  useEffect(() => {
    const handleScroll = () => {
      if (activeSection === 'admin') return;

      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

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
  }, [activeSection]);

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem('portfolio_admin_token', newToken);
    setToken(newToken);
    setIsAdmin(true);
    setShowLoginModal(false);
    setActiveSection('admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio_admin_token');
    setToken(null);
    setIsAdmin(false);
    setActiveSection('home');
    const homeEl = document.getElementById('home');
    if (homeEl) homeEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenAdminClick = () => {
    if (isAdmin) {
      setActiveSection('admin');
    } else {
      setShowLoginModal(true);
    }
  };

  const triggerCatalogRefresh = () => {
    setRefreshProjects(prev => prev + 1);
  };

  return (
    <>
      {/* Background Graphic Meshes */}
      <div className="bg-gradient-mesh"></div>

      {/* Floating Header Navbar */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isAdmin={isAdmin}
        onLogout={handleLogout}
        onOpenAdmin={handleOpenAdminClick}
      />

      {/* Main Container */}
      <main className="main-content-layout">
        {activeSection === 'admin' && isAdmin ? (
          <AdminDashboard 
            token={token} 
            onTriggerRefresh={triggerCatalogRefresh} 
          />
        ) : (
          <>
            <Hero 
              onViewProjects={() => {
                setActiveSection('projects');
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onContact={() => {
                setActiveSection('contact');
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <div className="section-divider"></div>
            
            <About />
            <div className="section-divider"></div>
            
            <Projects refreshTrigger={refreshProjects} />
            <div className="section-divider"></div>
            
            <Contact />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer-panel">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Rohit Portfolio. All rights reserved.</p>
          <p className="footer-credits">
            Built with React, Express, SQLite & <Heart size={12} className="heart-icon" />
          </p>
          {isAdmin && (
            <div className="footer-admin-indicator">
              <ShieldCheck size={14} /> Database Connected
            </div>
          )}
        </div>
      </footer>

      {/* Admin Login Modal Overlay */}
      {showLoginModal && (
        <AdminLogin 
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
}

export default App;
