import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import './Dashboard.css';
import { Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingsScreen = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Password form visibility
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // Alert message
  const [alertMessage, setAlertMessage] = useState('');

  // Password inputs
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Apply dark mode
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  const handleLogout = () => {
    alert('Logged out successfully');
    navigate('/login');
  };

  const handleUpdateProfile = () => {
    setAlertMessage('✅ Profile updated successfully!');
    setTimeout(() => setAlertMessage(''), 3000);
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm('Are you sure you want to delete your account?');
    if (confirmDelete) {
      alert('Account deleted successfully');
      navigate('/login');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('New password and confirm password do not match!');
      return;
    }
    setAlertMessage('✅ Password changed successfully!');
    setShowPasswordForm(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setAlertMessage(''), 3000);
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeTab="settings" />

      <div className="main-content">
        {/* HEADER */}
        <header className="top-header">
          <div className="breadcrumb">
            <span className="icon">🏠</span>
            <span>Dashboard</span>
            <span>/</span>
            <span>Settings</span>
          </div>

          <div className="header-actions">
            <button className="icon-btn">
              <Bell size={20} />
            </button>

            <div className="user-dropdown">
              <button className="user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                <span className="icon-btn">👤 </span>
                <span className="caret">▾</span>
              </button>

              {showUserMenu && (
                <div className="dropdown-menu">
                  <button onClick={() => navigate('/profile')}>👤 Profile</button>
                  <button onClick={() => navigate('/settings')}>⚙️ Settings</button>
                  <button className="danger" onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <h1>Settings</h1>

          {/* ALERT MESSAGE */}
          {alertMessage && (
            <div className="success-alert">
              {alertMessage}
            </div>
          )}

          {/* THEME SETTINGS */}
          <div className="settings-section">
            <h2>Appearance</h2>
            <div className="theme-option">
              <label>
                <input
                  type="radio"
                  name="theme"
                  checked={theme === 'light'}
                  onChange={() => setTheme('light')}
                />
                <span>Light Mode</span>
              </label>
            </div>
            <div className="theme-option">
              <label>
                <input
                  type="radio"
                  name="theme"
                  checked={theme === 'dark'}
                  onChange={() => setTheme('dark')}
                />
                <span>Dark Mode</span>
              </label>
            </div>
          </div>

          {/* NOTIFICATIONS */}
          <div className="settings-section">
            <h2>Notifications</h2>
            <div className="theme-option">
              <label>
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
                <span>Email Notifications</span>
              </label>
            </div>
          </div>

          {/* SECURITY */}
          <div className="settings-section">
            <h2>Security</h2>
            <div className="theme-option">
              <label>
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={() => setTwoFactor(!twoFactor)}
                />
                <span>Enable Two-Factor Authentication</span>
              </label>
            </div>

            {/* Change Password */}
            {!showPasswordForm ? (
              <button
                className="btn-outline"
                style={{ marginTop: '15px' }}
                onClick={() => setShowPasswordForm(true)}
              >
                Change Password
              </button>
            ) : (
              <form className="password-form" onSubmit={handleChangePassword}>
                <div className="search-bar">
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="search-bar">
                  <input
                    type="password"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="search-bar">
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn-secondary full-width">
                  Save Password
                </button>
              </form>
            )}
          </div>

          {/* ACCOUNT */}
          <div className="settings-section">
            <h2>Account</h2>
            <button
              className="btn-outline full-width"
              onClick={handleUpdateProfile}
            >
              Update Profile
            </button>

            <button
              className="btn-outline full-width"
              style={{ marginTop: '10px', borderColor: '#dc2626', color: '#dc2626' }}
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
