import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Mail, MessageSquare, PlusCircle, CheckCircle, AlertCircle, X, ExternalLink, Calendar, User } from 'lucide-react';

const AdminDashboard = ({ token, onTriggerRefresh }) => {
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' or 'messages'
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Project Form modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null); // null means adding a new project
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    techStack: '',
    image: '',
    githubUrl: '',
    liveUrl: '',
    category: 'Fullstack'
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Fetch API configuration
  const apiConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch both projects and messages in parallel
      const [projRes, msgRes] = await Promise.all([
        axios.get('http://localhost:5000/api/projects'),
        axios.get('http://localhost:5000/api/messages', apiConfig)
      ]);
      setProjects(projRes.data);
      setMessages(msgRes.data);
    } catch (err) {
      console.error("Failed to load dashboard data", err);
      setError("Failed to sync dashboard database. Please ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  // Open form to add new project
  const handleAddClick = () => {
    setEditingProject(null);
    setProjectForm({
      title: '',
      description: '',
      techStack: '',
      image: '',
      githubUrl: '',
      liveUrl: '',
      category: 'Fullstack'
    });
    setFormError('');
    setFormSuccess('');
    setIsFormOpen(true);
  };

  // Open form to edit project
  const handleEditClick = (project) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      techStack: project.techStack,
      image: project.image || '',
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      category: project.category
    });
    setFormError('');
    setFormSuccess('');
    setIsFormOpen(true);
  };

  // Handle delete project
  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project from the database?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`, apiConfig);
      setProjects(projects.filter(p => p.id !== id));
      onTriggerRefresh(); // Trigger frontend catalog reload
    } catch (err) {
      console.error("Delete project error", err);
      alert("Failed to delete project.");
    }
  };

  // Handle delete contact message
  const handleDeleteMessage = async (id) => {
    if (!window.confirm("Delete this inquiry from the database?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/messages/${id}`, apiConfig);
      setMessages(messages.filter(m => m.id !== id));
    } catch (err) {
      console.error("Delete message error", err);
      alert("Failed to delete message.");
    }
  };

  // Form submit handler (both create and edit)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    // Validations
    if (!projectForm.title.trim() || !projectForm.description.trim() || !projectForm.techStack.trim()) {
      setFormError("Title, Description, and Tech Stack fields are mandatory.");
      return;
    }

    try {
      if (editingProject) {
        // Edit API request
        const res = await axios.put(`http://localhost:5000/api/projects/${editingProject.id}`, projectForm, apiConfig);
        setProjects(projects.map(p => p.id === editingProject.id ? res.data : p));
        setFormSuccess("Project updated successfully in SQLite database!");
      } else {
        // Create API request
        const res = await axios.post('http://localhost:5000/api/projects', projectForm, apiConfig);
        setProjects([res.data, ...projects]);
        setFormSuccess("Project inserted successfully into SQLite database!");
        // Clear form
        setProjectForm({
          title: '',
          description: '',
          techStack: '',
          image: '',
          githubUrl: '',
          liveUrl: '',
          category: 'Fullstack'
        });
      }
      onTriggerRefresh(); // Trigger refresh on main frontend catalog
      setTimeout(() => setIsFormOpen(false), 1500);
    } catch (err) {
      console.error("Failed to commit project changes", err);
      setFormError("Failed to save project. Ensure API connection is alive.");
    }
  };

  return (
    <section id="admin" className="admin-dashboard-container section-padding fade-in">
      <div className="section-header">
        <span className="section-subtitle">Admin System</span>
        <h2 className="section-title gradient-text">Database Control Panel</h2>
      </div>

      {error && (
        <div className="form-status-alert alert-error" style={{ marginBottom: '24px' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Admin stats */}
      <div className="admin-stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper blue">
            <PlusCircle size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-label">Total Projects</span>
            <span className="stat-value">{projects.length}</span>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper purple">
            <Mail size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-label">Inquiries Received</span>
            <span className="stat-value">{messages.length}</span>
          </div>
        </div>
      </div>

      {/* Control Tabs */}
      <div className="admin-tabs-nav">
        <div className="tabs-buttons">
          <button 
            className={`tab-toggle-btn ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            <MessageSquare size={16} /> Manage Projects
          </button>
          <button 
            className={`tab-toggle-btn ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            <Mail size={16} /> Inbox Inquiries ({messages.filter(m => m).length})
          </button>
        </div>

        {activeTab === 'projects' && (
          <button onClick={handleAddClick} className="admin-add-project-btn">
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {/* Dashboard Loader */}
      {loading ? (
        <div className="projects-loading">
          <div className="loading-spinner"></div>
          <p>Syncing databases...</p>
        </div>
      ) : (
        <div className="dashboard-content-area">
          {/* Projects Management tab */}
          {activeTab === 'projects' && (
            <div className="admin-projects-grid">
              {projects.map((project) => (
                <div key={project.id} className="admin-project-row glass-panel fade-in">
                  <div className="admin-project-thumb-wrapper">
                    <img 
                      src={project.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"} 
                      alt="" 
                      className="admin-project-thumb"
                    />
                  </div>
                  <div className="admin-project-main">
                    <span className="admin-project-category">{project.category}</span>
                    <h4 className="admin-project-title">{project.title}</h4>
                    <p className="admin-project-stack">{project.techStack}</p>
                  </div>
                  <div className="admin-project-actions">
                    <button 
                      onClick={() => handleEditClick(project)} 
                      className="action-icon-btn edit" 
                      title="Edit project"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteProject(project.id)} 
                      className="action-icon-btn delete" 
                      title="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {projects.length === 0 && (
                <div className="no-projects-found">
                  <PlusCircle size={40} className="empty-icon" />
                  <p>Database is empty. Click 'Add Project' to insert data.</p>
                </div>
              )}
            </div>
          )}

          {/* Messages inbox tab */}
          {activeTab === 'messages' && (
            <div className="admin-messages-list">
              {messages.map((msg) => (
                <div key={msg.id} className="admin-message-card glass-panel fade-in">
                  <div className="msg-header">
                    <div className="msg-user">
                      <User size={16} className="msg-header-icon" />
                      <div>
                        <h4 className="msg-sender">{msg.name}</h4>
                        <span className="msg-email">{msg.email}</span>
                      </div>
                    </div>
                    <div className="msg-meta">
                      <div className="msg-date">
                        <Calendar size={13} style={{ marginRight: '4px' }} />
                        {new Date(msg.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      <button 
                        onClick={() => handleDeleteMessage(msg.id)} 
                        className="msg-delete-btn" 
                        title="Delete Inquiry"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="msg-body">
                    <h5 className="msg-subject">Subject: {msg.subject}</h5>
                    <p className="msg-content">{msg.message}</p>
                  </div>
                </div>
              ))}

              {messages.length === 0 && (
                <div className="no-projects-found">
                  <Mail size={40} className="empty-icon" />
                  <p>Your Inbox is empty.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Project Form Modal Overlay */}
      {isFormOpen && (
        <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
          <div className="modal-content glass-panel form-modal fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsFormOpen(false)}>
              <X size={20} />
            </button>
            <h3 className="modal-form-title">
              {editingProject ? `Edit Project Data` : 'Insert Project into DB'}
            </h3>
            
            {formError && (
              <div className="form-status-alert alert-error">
                <AlertCircle size={18} />
                <span>{formError}</span>
              </div>
            )}
            
            {formSuccess && (
              <div className="form-status-alert alert-success">
                <CheckCircle size={18} />
                <span>{formSuccess}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="admin-project-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="form-title">Project Title*</label>
                  <input
                    type="text"
                    id="form-title"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                    placeholder="E-Commerce App"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="form-category">Category*</label>
                  <select
                    id="form-category"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                    className="form-input"
                  >
                    <option value="Fullstack">Fullstack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-desc">Description*</label>
                <textarea
                  id="form-desc"
                  rows="3"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                  placeholder="Detailed description of functionalities..."
                  className="form-input"
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="form-stack">Tech Stack (comma separated)*</label>
                <input
                  type="text"
                  id="form-stack"
                  value={projectForm.techStack}
                  onChange={(e) => setProjectForm({...projectForm, techStack: e.target.value})}
                  placeholder="React, Express, PostgreSQL"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="form-image">Image URL</label>
                <input
                  type="text"
                  id="form-image"
                  value={projectForm.image}
                  onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="form-input"
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="form-git">GitHub Repository URL</label>
                  <input
                    type="text"
                    id="form-git"
                    value={projectForm.githubUrl}
                    onChange={(e) => setProjectForm({...projectForm, githubUrl: e.target.value})}
                    placeholder="https://github.com/..."
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="form-live">Live Demo URL</label>
                  <input
                    type="text"
                    id="form-live"
                    value={projectForm.liveUrl}
                    onChange={(e) => setProjectForm({...projectForm, liveUrl: e.target.value})}
                    placeholder="https://..."
                    className="form-input"
                  />
                </div>
              </div>

              <button type="submit" className="form-submit-btn">
                {editingProject ? 'Commit Database Update' : 'Insert Project Row'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminDashboard;
