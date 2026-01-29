import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './TestWindow.css';

function TestWindow({ subject, questions, timeLimit, onSectionComplete, studentInfo }) {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60);

  // --- 1. handleFinalSubmit ko useCallback mein wrap kiya (Warning Fix) ---
  const handleFinalSubmit = useCallback((isAuto = false) => {
    if (!isAuto) {
      const confirm = window.confirm("Warning: You cannot return to this section once submitted. Proceed?");
      if (!confirm) return;
    }

    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        score++;
      }
    });

    onSectionComplete(subject, score, selectedAnswers);
  }, [questions, selectedAnswers, subject, onSectionComplete]);

  // --- 2. Subject ya Questions change hone par reset logic ---
  useEffect(() => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setTimeLeft(timeLimit * 60);
  }, [subject, questions.length, timeLimit]);

  // --- 3. Timer Logic (Warning Fix) ---
  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinalSubmit(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, handleFinalSubmit]); // handleFinalSubmit add kiya dependency mein

  const handleOptionSelect = (ans) => {
    setSelectedAnswers(prev => ({ ...prev, [currentIdx]: ans }));
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="test-window-overlay">
        <div className="test-box">
          <h2 style={{color: 'white'}}>No questions available.</h2>
          <button className="submit-red" onClick={() => navigate('/dashboard')}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="test-window-overlay">
      <div className="test-box">
        <div className="test-header">
          <div className="sub-tag">{subject?.toUpperCase()} SECTION</div>
          <div className={`section-timer ${timeLeft < 60 ? 'blink-red' : ''}`}>
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>

        <div className="question-area">
          <div className="progress-bar-container">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <p className="q-count">Question {currentIdx + 1} of {questions.length}</p>
          <h2 className="q-text">{questions[currentIdx]?.q}</h2>
          
          <div className="options-list">
            {questions[currentIdx]?.options.map((opt, i) => (
              <button 
                key={i} 
                className={`opt-item ${selectedAnswers[currentIdx] === opt ? 'active-opt' : ''}`}
                onClick={() => handleOptionSelect(opt)}
              >
                <span className="opt-prefix">{String.fromCharCode(65 + i)}</span> {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="test-footer">
          <button 
            className="nav-btn" 
            disabled={currentIdx === 0} 
            onClick={() => setCurrentIdx(prev => prev - 1)}
          >
            PREVIOUS
          </button>
          
          {currentIdx === questions.length - 1 ? (
            <button className="submit-red pulse-anim" onClick={() => handleFinalSubmit(false)}>
              FINISH SECTION
            </button>
          ) : (
            <button className="next-btn" onClick={() => setCurrentIdx(prev => prev + 1)}>
              NEXT QUESTION
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TestWindow;