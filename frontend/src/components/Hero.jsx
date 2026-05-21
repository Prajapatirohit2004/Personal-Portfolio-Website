import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, Cpu, Database } from 'lucide-react';

const Hero = ({ onViewProjects, onContact }) => {
  const words = ["Full-Stack Developer", "Creative UI/UX Builder", "Database Architect", "Problem Solver"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Cursor blink
  useEffect(() => {
    const timeout = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  return (
    <section id="home" className="hero-container section-padding">
      <div className="hero-grid">
        {/* Left Text Column */}
        <div className="hero-text-content fade-in">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            Open to opportunities
          </div>
          
          <h1 className="hero-title">
            Crafting Digital <br />
            <span className="gradient-text">Experiences</span> that Matter
          </h1>
          
          <div className="typewriter-container">
            <span className="typewriter-label">Specializing in</span>
            <span className="typewriter-text">
              {words[index].substring(0, subIndex)}
              <span className={`typewriter-cursor ${blink ? 'visible' : ''}`}>|</span>
            </span>
          </div>
          
          <p className="hero-description">
            I design and implement robust full-stack applications, pairing responsive, 
            premium frontend architectures with secure, database-driven REST API backends.
          </p>
          
          <div className="hero-actions">
            <button onClick={onViewProjects} className="primary-action-btn">
              Explore Projects <ArrowRight size={18} className="arrow-icon" />
            </button>
            <button onClick={onContact} className="secondary-action-btn">
              Get in Touch
            </button>
          </div>
        </div>

        {/* Right Graphic Column */}
        <div className="hero-graphic-content">
          <div className="graphic-glow"></div>
          <div className="graphic-orbit-container">
            {/* Inner Rotating Gear or Ring */}
            <div className="orbit-ring ring-outer">
              <Code className="orbit-icon icon-1" size={20} />
              <Database className="orbit-icon icon-2" size={20} />
              <Cpu className="orbit-icon icon-3" size={20} />
            </div>
            <div className="orbit-ring ring-middle"></div>
            <div className="orbit-ring ring-inner">
              <svg viewBox="0 0 200 200" className="hero-core-svg">
                <defs>
                  <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="url(#coreGrad)" strokeWidth="4" className="spinning-poly" />
                <circle cx="100" cy="100" r="40" fill="url(#coreGrad)" opacity="0.8" className="pulsing-core" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
