import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  LogOut,
  Users,
  Code,
  Gamepad2,
  Dumbbell
} from 'lucide-react';
import Sidebar from './Sidebar';
import './Dashboard.css';
import { useClubs } from '../context/ClubsContext';

/* ===== CATEGORY ICON PICKER ===== */
const getCategoryIcon = (category) => {
  if (!category) return <Users size={26} />;

  const cat = category.toLowerCase();

  if (cat.includes('tech')) return <Code size={26} />;
  if (cat.includes('gaming')) return <Gamepad2 size={26} />;
  
  if (cat.includes('fitness') || cat.includes('gym')) return <Dumbbell size={26} />;

  return <Users size={26} />;
};

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const { clubs, addClub, addMember } = useClubs();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [memberForm, setMemberForm] = useState({
    name: '',
    targetClubId: ''
  });

  /* ===== ACTIONS ===== */

  const handleAddClub = () => {
    const clubName = prompt('Enter new club name:');
    const category = prompt('Enter club category (Technology, Gaming, Fitness, Music etc):');

    if (!clubName || !clubName.trim()) return;

    addClub(clubName.trim(), category || 'General');
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!memberForm.name || !memberForm.targetClubId) return;

    addMember(Number(memberForm.targetClubId), memberForm.name.trim());
    setMemberForm({ name: '', targetClubId: '' });
  };

  const handleViewDetails = (clubId) => {
    navigate(`/clubs/${clubId}/members`);
  };

  const handleLogout = () => {
    alert('Logged out successfully');
    navigate('/login', { replace: true });
  };

  /* ===== RENDER ===== */

  return (
    <div className="dashboard-container">
      <Sidebar activeTab="dashboard" />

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
            <button className="icon-btn">
              <Bell size={20} />
            </button>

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
        <div className="dashboard-content with-sidebar">
          <div className="dashboard-left">
            <div className="welcome-section">
              <h1>Welcome {user?.name || 'John Doe'}!</h1>

              <button onClick={handleAddClub} style={{ padding: '8px 16px', 
                background: 'linear-gradient(135deg, #4c6ef5 0%, #5f8aff 100%)', 
                color: '#fff', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '6px', cursor: 'pointer' }} >
                   + Add Club 
                   </button>
            </div>

            {/* STATS */}
            <div className="stats-grid">
              <StatCard
                title="Total Clubs"
                icon="📁"
                value={clubs.length}
                sub={`${clubs.reduce((a, c) => a + c.members.length, 0)} Members`}
                color="yellow"
              />
              <StatCard title="Total Activities" icon="✓" color="green" />
              <StatCard
                title="Total Members"
                icon="👥"
                value={clubs.reduce((a, c) => a + c.members.length, 0)}
                sub="Active Members"
                color="cyan"
              />
              <StatCard title="New Members" icon="✓" color="blue" />
            </div>

            {/* CLUBS */}
            <div className="clubs-section">
              <div className="section-header">
                <h2>Clubs</h2>
                <button className="btn-outline" onClick={handleAddClub}>
                  + Add Club
                </button>
              </div>

              <div className="clubs-flex">
                <div className="clubs-list">
                  {clubs.map((club) => (
                    <ClubCard
                      key={club.id}
                      name={club.name}
                      category={club.category}
                      members={`${club.members.length} Members`}
                      onView={() => handleViewDetails(club.id)}
                    />
                  ))}
                </div>

                {/* ADD MEMBER */}
                <aside className="add-member-sidebar">
                  <form className="sidebar-card" onSubmit={handleAddMember}>
                    <h3>Add Member</h3>

                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        value={memberForm.name}
                        onChange={(e) =>
                          setMemberForm({ ...memberForm, name: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Assign to Club</label>
                      <select
                        value={memberForm.targetClubId}
                        onChange={(e) =>
                          setMemberForm({
                            ...memberForm,
                            targetClubId: e.target.value
                          })
                        }
                        required
                      >
                        <option value="">Select Club</option>
                        {clubs.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button type="submit" className="submit-btn">
                      Add Member
                    </button>
                  </form>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ===== COMPONENTS ===== */

const StatCard = ({ title, icon, value, sub, color }) => (
  <div className={`stat-card ${color}`}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-info">
      <h3>{title}</h3>
      {value !== undefined && (
        <div className="stat-value">
          <span className="number">{value}</span>
          <span className="count">{sub}</span>
        </div>
      )}
    </div>
  </div>
);

const ClubCard = ({ name, category, members, onView }) => (
  <div className="club-card">
   <div className="club-icon" style={{ backgroundColor: '#4FC3F7' }}>
      {getCategoryIcon(category)}
    </div>

    <div className="club-info">
      <h3>{name}</h3>
      <p>{category} • {members}</p>
    </div>

    <button className="btn-view" onClick={onView}>
      View Details
    </button>
  </div>
);

export default Dashboard;
