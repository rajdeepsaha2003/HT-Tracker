import React from 'react';

const Header = ({ title }) => {
  return (
    <header className="main-header">
      <h1>{title}</h1>
      <div className="header-right">
        <span className="date">14 Jun 2025 • 09:42</span>
        <span className="status-badge"><span className="dot small"></span> Live Production</span>
      </div>
    </header>
  );
};

export default Header;
