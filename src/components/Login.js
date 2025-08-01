import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simple validation
      if (!formData.email || !formData.password) {
        throw new Error('Please fill in all fields');
      }

      // Demo credentials validation
      const validCredentials = [
        { email: 'demo@example.com', password: 'password123', name: 'Demo Learner', role: 'learner' },
        { email: 'author@example.com', password: 'password123', name: 'Demo Author', role: 'author' },
        { email: 'learner@example.com', password: 'password123', name: 'John Learner', role: 'learner' }
      ];

      const validUser = validCredentials.find(
        cred => cred.email === formData.email && cred.password === formData.password
      );

      if (!validUser) {
        throw new Error('Invalid email or password. Please use the demo credentials below.');
      }

      const userData = {
        id: Date.now().toString(),
        name: validUser.name,
        email: validUser.email,
        role: validUser.role
      };

      login(userData);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue your learning journey</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary auth-btn"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Sign up here
            </Link>
          </p>
        </div>

        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p><strong>Learner 1:</strong> demo@example.com / password123</p>
          <p><strong>Learner 2:</strong> learner@example.com / password123</p>
          <p><strong>Author:</strong> author@example.com / password123</p>
          <p><em>Only these credentials will work for login</em></p>
        </div>
      </div>
    </div>
  );
};

export default Login; 