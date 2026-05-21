import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Layers, Eye, X } from 'lucide-react';

const GithubIcon = ({ size = 18 }) => (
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


const Projects = ({ refreshTrigger }) => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Fullstack', 'Frontend', 'Backend'];

  // Fetch projects from express backend
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:5000/api/projects');
        setProjects(response.data);
        setError(null);
      } catch (err) {
        console.error("Backend projects fetch failed. Using fallback.", err);
        setError("Could not retrieve live project list. Showing fallback static projects.");
        // Static fallback if API is unreachable
        setProjects([
          {
            id: 1,
            title: "E-Commerce Cloud Platform",
            description: "A full-featured digital marketplace with secure Stripe payments, cart state management, product filtering, and a comprehensive seller administration panel.",
            techStack: "React, Node.js, Express, MongoDB, Redux, Stripe API",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
            githubUrl: "https://github.com/example/ecommerce-cloud",
            liveUrl: "https://example.com/ecommerce",
            category: "Fullstack"
          },
          {
            id: 2,
            title: "Quantum Task Workspace",
            description: "Collaborative, real-time board system supporting drag-and-drop workflow adjustments, sub-task tracking, time-logging, and team notifications.",
            techStack: "React, TailwindCSS, Socket.io, Node.js, SQLite, Framer Motion",
            image: "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&w=800&q=80",
            githubUrl: "https://github.com/example/quantum-task",
            liveUrl: "https://example.com/tasks",
            category: "Fullstack"
          },
          {
            id: 3,
            title: "Aura Weather Dashboard",
            description: "A sleek frontend dashboard presenting interactive charts of hourly/weekly atmospheric telemetry, geo-search, and automated location tracking.",
            techStack: "JavaScript, HTML5, CSS3, OpenWeather API, Chart.js",
            image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80",
            githubUrl: "https://github.com/example/aura-weather",
            liveUrl: "https://example.com/weather",
            category: "Frontend"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [refreshTrigger]);

  // Apply filters
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase()));
    }
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="projects-container section-padding">
      <div className="section-header">
        <span className="section-subtitle">Portfolio</span>
        <h2 className="section-title gradient-text">Featured Work</h2>
      </div>

      {/* Category Filters */}
      <div className="filter-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="projects-loading">
          <div className="loading-spinner"></div>
          <p>Loading projects...</p>
        </div>
      ) : (
        <>
          {error && <p className="projects-warning-message">{error}</p>}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="project-card glass-panel fade-in"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-card-image-wrapper">
                  <img 
                    src={project.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"} 
                    alt={project.title} 
                    className="project-card-image"
                  />
                  <div className="project-card-overlay">
                    <span className="overlay-icon-container">
                      <Eye size={20} />
                    </span>
                  </div>
                </div>
                <div className="project-card-info">
                  <div className="project-card-header">
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">
                    {project.description.length > 105 
                      ? `${project.description.substring(0, 105)}...` 
                      : project.description}
                  </p>
                  
                  <div className="project-tech-tags">
                    {project.techStack.split(',').slice(0, 4).map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech.trim()}</span>
                    ))}
                    {project.techStack.split(',').length > 4 && (
                      <span className="tech-tag-more">+{project.techStack.split(',').length - 4}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="no-projects-found">
              <Layers size={40} className="empty-icon" />
              <p>No projects found in this category.</p>
            </div>
          )}
        </>
      )}

      {/* Project Detail Modal Overlay */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass-panel fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
              <X size={20} />
            </button>
            <div className="modal-image-wrapper">
              <img 
                src={selectedProject.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"} 
                alt={selectedProject.title} 
                className="modal-image"
              />
            </div>
            <div className="modal-details">
              <span className="modal-category">{selectedProject.category}</span>
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-desc">{selectedProject.description}</p>
              
              <div className="modal-tech-list">
                <h4>Tech Stack</h4>
                <div className="project-tech-tags">
                  {selectedProject.techStack.split(',').map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech.trim()}</span>
                  ))}
                </div>
              </div>
              
              <div className="modal-actions">
                {selectedProject.githubUrl && (
                  <a 
                    href={selectedProject.githubUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="modal-action-btn github-btn"
                  >
                    <GithubIcon size={18} /> View Code
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a 
                    href={selectedProject.liveUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="modal-action-btn live-btn"
                  >
                    <ExternalLink size={18} /> Visit Project
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
