import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ExamOverview.css';

function ExamOverview() {
  const navigate = useNavigate();
  const location = useLocation();

  // Instructions screen se data receive ho raha hai
  const student = location.state || { 
    name: "Not Provided", 
    fatherName: "Not Provided", 
    email: "Not Provided", 
    regNo: "Not Provided" 
  };

  // Syncing subjects with your Dashboard/QuizData
  const subjects = [
    { name: "English", ques: 20, marks: 20 },
    { name: "Basic Math", ques: 20, marks: 20 },
    { name: "Advance Math", ques: 20, marks: 20 },
    { name: "GK", ques: 20, marks: 20 }
  ];

  return (
    <div className="ov-container">
      <div className="ov-card">
        <h1 className="ov-title">EXAM OVERVIEW</h1>

        <div className="ov-flex">
          {/* Left Side: Candidate Details */}
          <div className="ov-info">
            <h3 className="ov-label">Candidate Details</h3>
            <div className="ov-item"><strong>Name:</strong> {student.name}</div>
            <div className="ov-item"><strong>Father Name:</strong> {student.fatherName}</div>
            <div className="ov-item"><strong>Email:</strong> {student.email}</div>
            <div className="ov-item"><strong>Registration:</strong> {student.regNo}</div>
          </div>

          {/* Right Side: Paper Pattern */}
          <div className="ov-pattern">
            <h3 className="ov-label">Test Structure</h3>
            <table className="ov-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Total Ques.</th>
                  <th>Max Marks</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((s, i) => (
                  <tr key={i}>
                    <td>{s.name}</td>
                    <td>{s.ques}</td>
                    <td>{s.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="ov-stats-box">
               <div className="stat">Total Marks: <strong>80</strong></div>
               <div className="stat">Total Time: <strong>100 Minutes</strong></div>
            </div>
          </div>
        </div>

        <div className="ov-footer">
          <p>Please review your details. Once you click 'Begin', you will see the subject dashboard.</p>
          {/* FIX: Route changed from /actual-test to /dashboard to match App.js */}
          <button className="begin-btn" onClick={() => navigate('/dashboard')}>
            BEGIN EXAMINATION
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExamOverview;