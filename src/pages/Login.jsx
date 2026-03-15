import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [activeRole, setActiveRole] = useState('Admin');

  return (
    <div className="app-container">
      <div className="grid-background"></div>
      <div className="login-wrapper">
        <div className="glass-card login-card">
          <div className="logo-section">
            <div className="logo-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L4 7L12 12L20 7L12 2Z" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 12L12 17L20 12" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 17L12 22L20 17" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1>Smart<span>Trace</span></h1>
              <p>METAL PARTS TRACEABILITY SYSTEM</p>
            </div>
          </div>

          <div className="login-header">
            <h2>Sign In</h2>
            <p>Access your production dashboard</p>
          </div>

          <form className="login-form">
            <div className="form-group">
              <label>EMAIL ADDRESS</label>
              <input type="email" defaultValue="admin@smarttrace.in" />
            </div>
            <div className="form-group">
              <label>PASSWORD</label>
              <input type="password" defaultValue=".........." />
            </div>
            <div className="form-footer">
              <a href="#forgot">Forgot password?</a>
            </div>
            <button 
              type="button" 
              className="btn-primary w-full"
              onClick={onLogin}
            >
              Enter System
            </button>
          </form>

          <div className="login-alt">
            <p>Login as</p>
            <div className="role-buttons">
              {['Admin', 'Operator', 'Inspector'].map(role => (
                <button 
                  key={role}
                  className={`btn-outline ${activeRole === role ? 'active' : ''}`}
                  onClick={() => setActiveRole(role)}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="system-status">
            <span className="dot"></span>
            <p>System Online — IISc Bangalore</p>
            <span className="version">v2.1.4</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
