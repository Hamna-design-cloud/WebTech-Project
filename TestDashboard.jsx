import React, { useState, useEffect } from 'react';
import './TestDashboard.css';

function TestDashboard({ completedSections, onStartSubject }) {
  const [globalTime, setGlobalTime] = useState(100 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setGlobalTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const subjects = [
    { id: 'eng', name: "English", ques: 20, time: 25 },
    { id: 'bmath', name: "Basic Math", ques: 20, time: 25 },
    { id: 'amath', name: "Advance Math", ques: 20, time: 25 },
    { id: 'gk', name: "GK", ques: 20, time: 25 }
  ];

  const completedCount = Object.keys(completedSections).length;
  const progressPercentage = (completedCount / 4) * 100;

  return (
    <div className="dashboard-wrapper">
      <nav className="test-nav">
        <div className="nav-logo">GU TECH</div>
        <div className="global-timer">
          <span>Global Time Left: </span>
          <span className={`timer-countdown ${globalTime < 300 ? 'blink-red' : ''}`}>
            {formatTime(globalTime)}
          </span>
        </div>
      </nav>

      <div className="dashboard-container">
        <h2 className="main-heading">ADMISSION TEST PORTAL</h2>
        <p className="sub-heading">Select a subject to start. Once a section is submitted, it will be locked forever.</p>

        <div className="subject-grid">
          {subjects.map((sub) => {
            // SAFE CHECK: Ensure we check if the key exists
            const isFinished = completedSections.hasOwnProperty(sub.name);
            
            return (
              <div key={sub.id} className={`subject-card ${isFinished ? 'locked-card' : ''}`}>
                <div className="lock-icon">{isFinished ? '🔒' : '🔓'}</div>
                <h3>{sub.name}</h3>
                <div className="sub-details">
                  <p>Questions: {sub.ques}</p>
                  <p>Time: {sub.time} Mins</p>
                </div>
                <button 
                  className="start-section-btn"
                  disabled={isFinished || globalTime === 0}
                  onClick={() => onStartSubject(sub.name)}
                >
                  {isFinished ? "COMPLETED" : "START SECTION"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="progress-overview">
          <h3>Overall Test Progress</h3>
          <div className="progress-bar-container">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="progress-stats">
            <span>Completed: {completedCount}/4 Subjects</span>
            <span>Status: {completedCount === 4 ? "Ready to Submit" : "In Progress"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestDashboard;