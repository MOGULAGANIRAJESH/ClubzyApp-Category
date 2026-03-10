import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';
import {
  LayoutDashboard,
  Users,
  UserCircle,
  Settings,
  LogOut,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

const Sidebar = ({ activeTab }) => {
  const navigate = useNavigate(); // <-- React Router navigate

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="clubzy-logo">
          <div className="brand-logo"><ShieldCheck /></div>
          <h2>CLUBZY</h2>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigate('/dashboard')}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'clubs' ? 'active' : ''}`}
          onClick={() => navigate('/clubs')}
        >
          <Users size={20} />
          <span>Clubs</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => navigate('/profile')}
        >
          <UserCircle size={20} />
          <span>Profile</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => navigate('/settings')}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <button
          className="logout-button"
          onClick={() => navigate('/login')}
        >
          <LogOut size={28} />
          <span>Logout</span>
        </button>
      </div>

      <div className="user-dropdown-pill">
        <span>EGNL</span>
        <ChevronDown size={14} />
      </div>
    </div>
  );
};

export default Sidebar;
