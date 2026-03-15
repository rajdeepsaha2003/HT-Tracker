import React from 'react';

const Placeholder = ({ title }) => (
  <div className="page-content">
    <div className="glass-card" style={{ padding: '4rem', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '1rem', color: 'var(--accent-cyan)' }}>{title}</h2>
      <p style={{ color: 'var(--text-secondary)' }}>This module is currently being optimized for real-time traceability.</p>
    </div>
  </div>
);

export const Reports = () => <Placeholder title="Reports & Analytics" />;
export const AdminSettings = () => <Placeholder title="Admin / Settings" />;
export const PartDetail = () => <Placeholder title="Part Detail" />;
