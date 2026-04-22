import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        <div className="landing-header">
          <h1>MS Office Skills Assessment</h1>
          <p className="landing-subtitle">Choose your role to continue</p>
        </div>

        <div className="landing-picker">
          <button
            className="picker-btn candidate-btn"
            onClick={() => navigate('/candidate')}
          >
            <div className="picker-icon">📝</div>
            <div className="picker-text">
              <h2>I'm a Candidate</h2>
              <p>Take the assessment test</p>
            </div>
          </button>

          <button
            className="picker-btn admin-btn"
            onClick={() => navigate('/admin')}
          >
            <div className="picker-icon">📊</div>
            <div className="picker-text">
              <h2>I'm an Admin</h2>
              <p>View test results and analytics</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}