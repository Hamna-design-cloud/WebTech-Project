import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', fatherName: '', email: '', regNo: '' });

  useEffect(() => {
    // Splash screen timer
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'student') {
      localStorage.setItem('temp_student_info', JSON.stringify(formData));
      navigate('/instructions', { state: formData });
    } else {
      navigate('/admin'); 
    }
  };

  if (loading) {
    return (
      <div className="splash-container">
        <div className="crazy-loader">
          <span className="letter">G</span>
          <span className="letter">U</span>
          <span className="letter space"> </span>
          <span className="letter">T</span>
          <span className="letter">E</span>
          <span className="letter">C</span>
          <span className="letter">H</span>
        </div>
        <div className="loading-bar-container">
          <div className="loading-bar-progress"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-master-wrapper">
      {/* Animated Cyber Background */}
      <div className="cyber-bg">
        <span></span><span></span><span></span><span></span>
      </div>

      <div className="glass-login-card anim-pop-in">
        <div className="card-brand">
          <h1 className="neon-text">GU<span>TECH</span></h1>
          <p className="tagline">The Future of Innovation</p>
        </div>

        {!role ? (
          <div className="role-selection-grid">
            <h2 className="glitch" data-text="SELECT ACCESS">SELECT ACCESS</h2>
            <button className="cyber-btn btn-primary" onClick={() => setRole('student')}>
              <span className="btn-content">STUDENT PORTAL</span>
              <span className="btn-glitch"></span>
            </button>
            <button className="cyber-btn btn-secondary" onClick={() => setRole('admin')}>
              <span className="btn-content">ADMIN TERMINAL</span>
              <span className="btn-glitch"></span>
            </button>
          </div>
        ) : (
          <div className="form-wrapper anim-fade-in">
            <h3 className="login-title">{role.toUpperCase()} AUTHENTICATION</h3>
            <form onSubmit={handleLogin} className="cyber-form">
              <div className="input-box">
                <input name="name" type="text" required onChange={handleChange} />
                <label>Full Name</label>
              </div>
              
              {role === 'student' ? (
                <>
                  <div className="input-box">
                    <input name="fatherName" type="text" required onChange={handleChange} />
                    <label>Father Name</label>
                  </div>
                  <div className="input-box">
                    <input name="email" type="email" required onChange={handleChange} />
                    <label>Corporate Email</label>
                  </div>
                  <div className="input-box">
                    <input name="regNo" type="text" required onChange={handleChange} />
                    <label>Registration Number</label>
                  </div>
                </>
              ) : (
                <>
                  <div className="input-box">
                    <input type="text" required />
                    <label>Department Code</label>
                  </div>
                  <div className="input-box">
                    <input type="password" required />
                    <label>Access Key</label>
                  </div>
                </>
              )}
              
              <button type="submit" className="login-trigger">
                INITIALIZE LOGIN
              </button>
              <button type="button" className="back-link" onClick={() => setRole(null)}>
                ← Terminate Session
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Welcome;