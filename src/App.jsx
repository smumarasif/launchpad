import React, { useState } from 'react';
import CandidateView from './pages/CandidateView';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState('candidate');

  return (
    <div className="app-container">
      <div className="view-toggle">
        <button
          className={`toggle-btn ${currentView === 'candidate' ? 'active' : ''}`}
          onClick={() => setCurrentView('candidate')}
        >
          Take Test
        </button>
        <button
          className={`toggle-btn ${currentView === 'admin' ? 'active' : ''}`}
          onClick={() => setCurrentView('admin')}
        >
          Admin Dashboard
        </button>
      </div>

      {currentView === 'candidate' && <CandidateView />}
      {currentView === 'admin' && <AdminDashboard />}
    </div>
  );
}