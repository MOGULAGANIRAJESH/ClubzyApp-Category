import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useNavigate, useParams } from 'react-router-dom';
import './Dashboard.css';
import { Bell, LogOut } from 'lucide-react';
import { useClubs } from '../context/ClubsContext';

const ClubMembersScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();                 // ✅ club id from URL
  const { clubs } = useClubs();               // ✅ shared clubs data

  const club = clubs.find(c => c.id === Number(id));
  const members = club?.members || [];

  const [searchTerm, setSearchTerm] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  /* ===== LOGOUT ===== */
  const handleLogout = () => {
    alert('Logged out successfully');
    navigate('/login', { replace: true });
  };

  if (!club) {
    return <div className="dashboard-container">Club not found</div>;
  }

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
            <span>/</span>
            <span>{club.name}</span>
            <span>/</span>
            <span>Members</span>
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
            <h1>Members</h1>
          </div>

          {/* TABS */}
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`tab ${activeTab === 'members' ? 'active' : ''}`}
              onClick={() => setActiveTab('members')}
            >
              Members
            </button>
            
          </div>

          {/* SEARCH */}
          {activeTab === 'members' && (
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}

          {/* MEMBERS LIST */}
          {activeTab === 'members' && (
            <div className="members-list">
              {members
                .filter(m =>
                  m.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((member) => (
                  <MemberCard
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    avatar="👤"
                  />
                ))}
            </div>
          )}

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="overview-section">
              {/* <h2>Club Overview</h2> */}

              <p><strong>Club Name:</strong> {club.name}</p>
              <p><strong>Total Members:</strong> {members.length}</p>
              <p><strong>Admins:</strong> {members.filter(m => m.role === 'Admin').length}</p>
              <p><strong>Members:</strong> {members.filter(m => m.role === 'Member').length}</p>

              <h3>Member Details:</h3>
              <table className="overview-table">
                <thead>
                  <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td>👤</td>
                      <td>{m.name}</td>
                      <td>{m.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PAGINATION */}
          {activeTab === 'members' && (
            <div className="pagination">
              <button>&lt;</button>
              <button className="active">1</button>
              <button>2</button>
              <button>3</button>
              <button>&gt;</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ===== MEMBER CARD ===== */

const MemberCard = ({ name, role, avatar }) => (
  <div className="member-card">
    <div className="member-avatar">{avatar}</div>
    <div className="member-info">
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
    <button className="member-role-badge">{role}</button>
  </div>
);

export default ClubMembersScreen;
