import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Instructions.css';

function Instructions() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Welcome.jsx se poora formData receive karein
  const studentData = location.state || { name: "Student" };

  const rules = [
    { id: 1, title: "Time Limit", desc: "You have 100 minutes for the full test.", icon: "⏱️" },
    { id: 2, title: "Questions", desc: "Total 80 MCQs (20 per section).", icon: "📝" },
    { id: 3, title: "Navigation", desc: "Sections can be done in any order.", icon: "🚫" },
    { id: 4, title: "Result", desc: "Instant feedback after all sections.", icon: "🏆" }
  ];

  return (
    <div className="instr-container">
      <header className="instr-header">
        <h1>Welcome, <span className="highlight">{studentData.name}</span></h1>
        <p>Please read the following instructions carefully before starting the exam.</p>
      </header>

      <div className="cards-grid">
        {rules.map((rule, index) => (
          <div className="rule-card" key={rule.id} style={{ animationDelay: `${index * 0.2}s` }}>
            <div className="rule-icon">{rule.icon}</div>
            <h3>{rule.title}</h3>
            <p>{rule.desc}</p>
          </div>
        ))}
      </div>

      <div className="action-area">
        {/* Next screen pe studentData pass kar rahay hain */}
        <button className="start-btn" onClick={() => navigate('/overview', { state: studentData })}>
          I AM READY - START TEST
        </button>
      </div>
    </div>
  );
}

export default Instructions;