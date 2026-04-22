import React, { useState } from 'react';

export default function CandidateInfo({ onStartTest }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onStartTest({ name: name.trim(), email: email.trim() });
  };

  return (
    <div className="candidate-info-container">
      <div className="info-card">
        <div className="info-header">
          <h1>MS Office Skills Assessment</h1>
          <p className="info-subtitle">Test your knowledge on Microsoft Word, Excel, and computer skills</p>
        </div>

        <form onSubmit={handleSubmit} className="info-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              placeholder="Enter your full name"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              placeholder="Enter your email address"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="info-details">
            <h3>Test Details</h3>
            <ul>
              <li>📝 <strong>100 Questions</strong> - Multiple choice format</li>
              <li>⏱️ <strong>Untimed</strong> - Take as long as you need</li>
              <li>🎯 <strong>Topics</strong> - MS Word, Excel, Shortcuts, General IT Skills</li>
              <li>✅ <strong>Instant Results</strong> - See your score immediately after completion</li>
              <li>🚫 <strong>Single Attempt</strong> - You can only take this test once</li>
            </ul>
          </div>

          <button type="submit" className="btn-primary btn-large">
            Start Test →
          </button>
        </form>
      </div>
    </div>
  );
}