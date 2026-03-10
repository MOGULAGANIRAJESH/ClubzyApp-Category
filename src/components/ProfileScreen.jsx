import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import './Dashboard.css';
import { Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const [profileData, setProfileData] = useState({
    fullName: 'John Doe',
    email: 'JohnDoe@gmail.com',
    role: 'Club Administrator',
    phone: '+91 98765 43210',
  });

  /* ===== LOAD DATA FROM LOCALSTORAGE ===== */
  useEffect(() => {
    const savedProfile = localStorage.getItem('profileData');
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }

    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  /* ===== SAVE IMAGE ===== */
  useEffect(() => {
    if (profileImage) {
      localStorage.setItem('profileImage', profileImage);
    } else {
      localStorage.removeItem('profileImage');
    }
  }, [profileImage]);

  /* ===== HANDLERS ===== */
  const handleSave = () => {
    localStorage.setItem('profileData', JSON.stringify(profileData));
    setIsEditing(false);
    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeTab="profile" />

      <div className="main-content">
        {/* HEADER */}
        <header className="top-header">
          <div className="breadcrumb">
            <span className="icon">🏠</span>
            <span>Dashboard</span>
            <span>/</span>
            <span>Profile</span>
          </div>

          <div className="header-actions">
            <button className="icon-btn">
              <Bell size={20} />
            </button>

            <div className="user-dropdown">
              <button
                className="user-btn"
                onClick={() => setShowMenu(!showMenu)}
              >
                👤 <span className="caret">▾</span>
              </button>

              {showMenu && (
                <div className="dropdown-menu">
                  <button onClick={() => navigate('/profile')}>👤 Profile</button>
                  <button onClick={() => navigate('/settings')}>⚙️ Settings</button>
                  <button
                    className="danger"
                    onClick={() => navigate('/login')}
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* SUCCESS MESSAGE */}
          {showSuccess && (
            <div className="success-alert">
              ✅ Profile updated successfully
            </div>
          )}

          <h1>Profile</h1>

          {/* PROFILE CARD */}
          <div className="profile-card">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                    }}
                  />
                ) : (
                  profileData.fullName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                )}
              </div>
            </div>

            <div className="profile-info">
              <h2>{profileData.fullName}</h2>

              <button
                className="btn-outline"
                style={{ marginTop: '15px' }}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>

              {isEditing && (
                <div style={{ marginTop: '10px' }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />

                  {profileImage && (
                    <button
                      className="btn-outline"
                      style={{ marginTop: '10px' }}
                      onClick={handleRemoveImage}
                    >
                      Remove Image
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* PERSONAL INFO */}
          <div className="settings-section" style={{ marginTop: '30px' }}>
            <h2>Personal Information</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={profileData.fullName}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    fullName: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="text"
                value={profileData.email}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <input
                type="text"
                value={profileData.role}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    role: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                value={profileData.phone}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    phone: e.target.value,
                  })
                }
              />
            </div>

            {isEditing && (
              <button
                className="btn-secondary full-width"
                onClick={handleSave}
              >
                Save Changes
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
