import React from 'react';
import { User, Briefcase, GraduationCap, Award } from 'lucide-react';

const About = () => {
  const skills = [
    { name: "React.js / Redux", percentage: 92, category: "Frontend" },
    { name: "JavaScript / TypeScript", percentage: 95, category: "Frontend" },
    { name: "CSS Modules / Custom Layouts", percentage: 88, category: "Frontend" },
    { name: "Node.js / Express.js", percentage: 90, category: "Backend" },
    { name: "Database Design (SQL/Sequelize)", percentage: 85, category: "Backend" },
    { name: "REST APIs & JWT Security", percentage: 93, category: "Backend" },
    { name: "Git / Version Control", percentage: 90, category: "Tools" },
    { name: "Docker & Deployment (Render/Vercel)", percentage: 80, category: "Tools" }
  ];

  const timeline = [
    {
      type: "work",
      role: "Full-Stack Engineer",
      company: "InnovateTech Corp",
      period: "2024 - Present",
      description: "Spearheaded development of scalable React single-page apps integrated with Express.js backends. Optimized database queries resulting in a 40% loading speed improvement."
    },
    {
      type: "work",
      role: "Backend Web Developer",
      company: "DataStream Solutions",
      period: "2022 - 2024",
      description: "Designed secure internal APIs and microservices. Managed relational database schemas and automated data seeding and migration pipelines."
    },
    {
      type: "education",
      role: "B.S. Computer Science",
      company: "Metropolitan University",
      period: "2018 - 2022",
      description: "Graduated with honors. Specialized in Software Engineering and Database Management Systems. Developed various project portfolios."
    }
  ];

  return (
    <section id="about" className="about-container section-padding">
      <div className="section-header">
        <span className="section-subtitle">Profile</span>
        <h2 className="section-title gradient-text">About & Skills</h2>
      </div>

      <div className="about-grid">
        {/* Left Column: Bio & Skills */}
        <div className="about-skills-content">
          <div className="about-bio glass-panel">
            <h3 className="panel-title"><User size={18} className="panel-icon" /> My Background</h3>
            <p>
              I am a driven Software Engineer focused on crafting clean, performant, and premium web products. 
              My expertise covers the entire lifecycle of software, from responsive, beautiful frontend styling 
              to robust database modeling.
            </p>
            <p style={{ marginTop: '12px' }}>
              I thrive on tackling complex architecture problems and streamlining workflows, ensuring that every 
              application is fast, accessible, and user-centric.
            </p>
          </div>

          <div className="skills-card glass-panel">
            <h3 className="panel-title"><Award size={18} className="panel-icon" /> Technical Expertise</h3>
            <div className="skills-list">
              {skills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div 
                      className="skill-bar-fill" 
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="about-timeline-content glass-panel">
          <h3 className="panel-title">
            <Briefcase size={18} className="panel-icon" /> Professional Timeline
          </h3>
          
          <div className="timeline-items">
            {timeline.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker">
                  {item.type === 'work' ? <Briefcase size={14} /> : <GraduationCap size={14} />}
                </div>
                <div className="timeline-details">
                  <span className="timeline-period">{item.period}</span>
                  <h4 className="timeline-role">{item.role}</h4>
                  <h5 className="timeline-company">{item.company}</h5>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
