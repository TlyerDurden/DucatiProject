import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ScoreRing from '../components/ScoreRing';
import ProgressChart from '../components/ProgressChart';
import { useDashboardStore } from '../store/dashboardStore';
import './Dashboard.css';

export default function Dashboard() {
  const { profile, activities, fetchProfile, fetchActivities } = useDashboardStore();
  const [activeTab, setActiveTab] = useState('progress');

  useEffect(() => {
    fetchProfile();
    fetchActivities();
  }, []);

  return (
    <div className="dashboard-container">
      <Navbar />

      <main className="dashboard">
        {/* Tab Toggle */}
        <div className="toggle-container">
          <div className="toggle" id="tab-toggle">
            <span
              className={`toggle-item ${activeTab === 'latest' ? 'active' : ''}`}
              onClick={() => setActiveTab('latest')}
            >
              LATEST
            </span>
            <span
              className={`toggle-item ${activeTab === 'sections' ? 'active' : ''}`}
              onClick={() => setActiveTab('sections')}
            >
              SECTIONS
            </span>
            <span
              className={`toggle-item ${activeTab === 'progress' ? 'active' : ''}`}
              onClick={() => setActiveTab('progress')}
            >
              PROGRESS
            </span>
            <div className="toggle-bg"></div>
          </div>
        </div>

        {/* Profile Header */}
        <section className="profile">
          <h1 className="profile-name">{profile?.full_name || 'Loading...'}</h1>
          <p className="profile-subtitle">
            So, how do points work?
            <span className="info-icon" aria-label="Points info">
              <i className="fas fa-info-circle"></i>
            </span>
          </p>

          <div className="profile-buttons">
            <button className="btn btn-profile">
              <i className="fas fa-user"></i>
              PROFILE
            </button>
            <button className="btn btn-leaderboard">
              <i className="fas fa-chart-bar"></i>
              LEADERBOARDS
            </button>
          </div>
        </section>

        {/* Score Ring */}
        <ScoreRing points={profile?.points || 0} level={profile?.level || 1} />

        {/* Progress Chart */}
        <ProgressChart />
      </main>
    </div>
  );
}
