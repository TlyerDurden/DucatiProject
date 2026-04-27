import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="brand">DUCATI BENGALURU</span>
      </div>

      <div className="nav-center">
        <a href="#dashboard" className="nav-link active">Dashboard</a>
        <a href="#sections" className="nav-link">Sections</a>
        <a href="#situations" className="nav-link">Situations</a>
        <a href="#simulation" className="nav-link">Simulation</a>
        <a href="#progress" className="nav-link">Progress</a>
      </div>

      <div className="nav-right">
        <button className="icon-btn" aria-label="Search">
          <i className="fas fa-search"></i>
        </button>
        <button className="icon-btn" aria-label="Notifications">
          <i className="fas fa-bell"></i>
        </button>
        <button className="icon-btn" onClick={handleLogout} aria-label="Logout">
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>
    </nav>
  );
}
