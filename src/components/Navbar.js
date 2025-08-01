import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1>CourseManager</h1>
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/courses" className="nav-link">Courses</Link>
          {currentUser.role === 'author' && (
            <Link to="/add-course" className="nav-link">Add Course</Link>
          )}
          <Link to="/profile" className="nav-link">Profile</Link>
        </div>
        
        <div className="navbar-user">
          <span className="user-name">Welcome, {currentUser.name}</span>
          <span className="user-role-badge">{currentUser.role}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 