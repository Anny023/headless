import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Profile.css';

const Profile = () => {
  const { currentUser } = useAuth();

  return (
    <div className="profile">
      <div className="profile-header">
        <h1>Profile</h1>
        <p>Manage your account information</p>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-placeholder">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
          </div>
          
          <div className="profile-info">
            <h2>{currentUser.name}</h2>
            <p className="user-email">{currentUser.email}</p>
            <p className="user-role">Role: {currentUser.role}</p>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-section">
            <h3>Account Information</h3>
            <div className="detail-item">
              <span className="label">Full Name:</span>
              <span className="value">{currentUser.name}</span>
            </div>
            <div className="detail-item">
              <span className="label">Email:</span>
              <span className="value">{currentUser.email}</span>
            </div>
            <div className="detail-item">
              <span className="label">User ID:</span>
              <span className="value">{currentUser.id}</span>
            </div>
            <div className="detail-item">
              <span className="label">Account Type:</span>
              <span className="value">{currentUser.role}</span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Preferences</h3>
            <p>Profile customization features will be available soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 