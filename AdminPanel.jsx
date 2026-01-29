import React, { useState, useEffect } from 'react';
import './AdminPanel.css';

function AdminPanel({ quizData, sectionSettings, onUpdate }) {
  const [results, setResults] = useState([]);
  const [activeTab, setActiveTab] = useState('results');
  const [viewQuestionsSub, setViewQuestionsSub] = useState(null);
  const [selectedSub, setSelectedSub] = useState('English');
  const [newQuestion, setNewQuestion] = useState({ q: '', options: ['', '', '', ''], correct: '' });

  useEffect(() => {
    const savedResults = JSON.parse(localStorage.getItem('allResults') || '[]');
    setResults(savedResults);
  }, [activeTab]);

  // --- 🔥 FIX: ADD QUESTION ---
  const handleSaveQuestion = (e) => {
    e.preventDefault();
    
    // 1. Purane data ki copy banayein
    const updatedData = { ...quizData };
    const questionToAdd = { ...newQuestion, id: Date.now() }; // Unique ID
    
    // 2. Naya question add karein
    updatedData[selectedSub] = [...updatedData[selectedSub], questionToAdd];
    
    // 3. App.js ko update bhejien (Ye sabse zaroori hai)
    onUpdate(updatedData, sectionSettings);
    
    alert("Question Added Successfully! Ab ye student portal par nazar aayega.");
    setNewQuestion({ q: '', options: ['', '', '', ''], correct: '' });
  };

  // --- 🔥 FIX: DELETE QUESTION ---
  const handleDeleteQuestion = (subject, qId) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      // 1. Filter karke naya array banayein
      const updatedData = { ...quizData };
      updatedData[subject] = updatedData[subject].filter(q => q.id !== qId);
      
      // 2. App.js ko update bhejien taake student portal refresh ho jaye
      onUpdate(updatedData, sectionSettings);
    }
  };

  const clearResults = () => {
    if(window.confirm("This will permanently delete all student records. Proceed?")) {
      localStorage.removeItem('allResults');
      setResults([]);
    }
  };

  return (
    <div className="admin-wrapper">
      <nav className="admin-navbar">
        <div className="admin-logo">GU <span>TECH</span> <small>ADMIN</small></div>
        <div className="admin-nav-links">
          <button className={activeTab === 'results' ? 'active' : ''} onClick={() => setActiveTab('results')}>Results Overview</button>
          <button className={activeTab === 'manage' ? 'active' : ''} onClick={() => setActiveTab('manage')}>Exam Configuration</button>
          <button className={activeTab === 'add-q' ? 'active' : ''} onClick={() => setActiveTab('add-q')}>Add New Question</button>
          <button className="admin-logout" onClick={() => window.location.href='/'}>Logout</button>
        </div>
      </nav>

      <main className="admin-main">
        {activeTab === 'results' && (
          <div className="admin-card anim-fade-in">
            <div className="admin-card-header">
              <h3>Student Performance Logs</h3>
              <button className="btn-clear" onClick={clearResults}>Clear All History</button>
            </div>
            <div className="table-responsive">
              <table className="modern-table">
                <thead>
                  <tr><th>Reg #</th><th>Name</th><th>Score</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {results.length > 0 ? results.map((res, i) => (
                    <tr key={i}>
                      <td><span className="badge-reg">{res.studentInfo?.regNo || 'N/A'}</span></td>
                      <td>{res.studentInfo?.name || 'Unknown'}</td>
                      <td className="text-bold">{res.total} / 80</td>
                      <td className="text-muted">{res.date}</td>
                    </tr>
                  )) : <tr><td colSpan="4" className="empty-state">No records found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="config-grid anim-fade-in">
            {Object.keys(sectionSettings).map(sub => (
              <div key={sub} className="config-box">
                <div className="config-box-header">
                  <h4>{sub}</h4>
                  <button className="btn-edit-qs" onClick={() => setViewQuestionsSub(viewQuestionsSub === sub ? null : sub)}>
                    {viewQuestionsSub === sub ? 'Close Bank' : 'Edit Bank'}
                  </button>
                </div>
                {viewQuestionsSub === sub && (
                  <div className="question-drawer anim-slide-down">
                    {quizData[sub].map((q, idx) => (
                      <div key={q.id || idx} className="drawer-item">
                        <p>{idx + 1}. {q.q.substring(0, 30)}...</p>
                        <button className="btn-del" onClick={() => handleDeleteQuestion(sub, q.id)}>🗑️</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'add-q' && (
          <div className="admin-card add-q-container anim-fade-in">
            <h3>Add New Question</h3>
            <form onSubmit={handleSaveQuestion} className="modern-form">
              <div className="form-group">
                <label>Category</label>
                <select onChange={(e) => setSelectedSub(e.target.value)}>
                  {Object.keys(quizData).map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <textarea placeholder="Type question..." value={newQuestion.q} onChange={(e) => setNewQuestion({...newQuestion, q: e.target.value})} required />
              <div className="options-grid">
                {newQuestion.options.map((opt, i) => (
                  <input key={i} placeholder={`Option ${i+1}`} value={opt} onChange={(e) => {
                    const o = [...newQuestion.options]; o[i] = e.target.value; setNewQuestion({...newQuestion, options: o});
                  }} required />
                ))}
              </div>
              <input placeholder="Exact Correct Answer" value={newQuestion.correct} onChange={(e) => setNewQuestion({...newQuestion, correct: e.target.value})} required />
              <button type="submit" className="btn-submit-q">Update System Data</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminPanel;