import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import './Dashboard.css';
import {
  Bell,
  LogOut,
  Users,
  Code,
  Gamepad2,
  Dumbbell
} from 'lucide-react';
import { useClubs } from '../context/ClubsContext';

/* ===== SAFE ICON PICKER ===== */
const getClubIcon = (club) => {
  const name = String(club?.name || '').toLowerCase();
  const category = String(club?.category || '').toLowerCase();

  if (category === 'technology') return <Code size={30} />;
  if (category === 'gaming') return <Gamepad2 size={30} />;
  if (category === 'fitness') return <Dumbbell size={30} />;
  return <Users size={30} />;
};

const ClubsListScreen = () => {
  const navigate = useNavigate();
  const { clubs, removeClub } = useClubs();

  const [showUserMenu, setShowUserMenu] = useState(false);

  /* ===== REMOVE CLUB ===== */
  const handleRemoveClub = (id) => {
    if (window.confirm('Are you sure you want to remove this club?')) {
      removeClub(id);
    }
  };

  /* ===== LOGOUT ===== */
  const handleLogout = () => {
    alert('Logged out successfully');
    navigate('/login', { replace: true });
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeTab="clubs" />

      <div className="main-content">
        {/* HEADER */}
        <header className="top-header">
          <div className="breadcrumb">
            <span className="icon">🏠</span>
            <span>Dashboard</span>
            <span>/</span>
            <span>Clubs</span>
          </div>

          <div className="header-actions">
            <button className="icon-btn"><Bell size={20} /></button>

            <div className="user-dropdown">
              <button
                className="user-btn"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <span className="icon-btn">👤</span>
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

        {/* CONTENT */}
        <div className="dashboard-content">
          <div className="section-header">
            <h1>Clubs</h1>
          </div>

          <div className="clubs-flex">
            {/* CLUB LIST */}
            <div className="clubs-list full-width">
              {clubs.map((club) => (
                <ClubListItem
                  key={club.id}
                  club={club}
                  onView={() => navigate(`/clubs/${club.id}/members`)}
                  onRemove={() => handleRemoveClub(club.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ===== CLUB ITEM ===== */
const ClubListItem = ({ club, onView, onRemove }) => (
  <div className="club-list-item">
  <div className="club-icon" style={{ backgroundColor: '#4FC3F7' }}>
      {getClubIcon(club)}
    </div>

    <div className="club-info">
      <h3>{club.name}</h3>
      <p>{club.category} • {club.members.length} Members</p>
    </div>

    <div className="club-actions">
      <button className="btn-view" onClick={onView}>View Details</button>

      <button
        className="btn-remove"
        onClick={onRemove}
        style={{
          background: '#ff4d4f',
          color: '#fff',
          border: 'none',
          padding: '10px 22px',
          marginLeft: '8px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: 600
        }}
      >
        Remove
      </button>
    </div>
  </div>
);

export default ClubsListScreen;
