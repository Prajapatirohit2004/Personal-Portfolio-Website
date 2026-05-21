import React, { useState } from 'react';
import axios from 'axios';
import { Lock, User, Eye, EyeOff, AlertCircle, X } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Both username and password are required.");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password
      });
      const { token } = response.data;
      onLoginSuccess(token);
    } catch (err) {
      console.error("Login failed", err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Login failed. Check server connection or admin password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-modal-overlay" onClick={onClose}>
      <div className="login-modal-content glass-panel fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="login-modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        
        <div className="login-header">
          <div className="lock-icon-container">
            <Lock size={22} />
          </div>
          <h3>Admin Control Gateway</h3>
          <p>Provide credentials to unlock database configurations</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="form-status-alert alert-error">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="login-username">Username</label>
            <div className="input-with-icon-wrapper">
              <User className="input-inner-icon" size={16} />
              <input
                type="text"
                id="login-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="form-input has-icon"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-with-icon-wrapper">
              <Lock className="input-inner-icon" size={16} />
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input has-icon"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="login-submit-btn">
            {loading ? (
              <div className="btn-spinner"></div>
            ) : (
              "Authenticate Connection"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
