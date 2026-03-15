import React, { useState, useEffect } from 'react';
import { Settings, User, Bell, Database, Shield, Save, Zap, Activity, Cpu, Lock, Clock, History } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const AdminSettings = () => {
  const { addNotification } = useNotifications();
  const [activeTab, setActiveTab] = useState('system');
  const [simSpeed, setSimSpeed] = useState(1);
  const [metrics, setMetrics] = useState({
    dbLatency: 12,
    apiUptime: 99.99,
    nodeSync: 'SYNKED'
  });

  // Simulated live metrics flicker
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        dbLatency: Math.floor(8 + Math.random() * 8),
        apiUptime: 99.98 + (Math.random() * 0.02)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSave = () => {
    addNotification('System configuration updated successfully', 'success');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'system':
        return (
          <div className="settings-pane animate-fadeIn">
            <div className="card-header">
              <h3>System Configuration</h3>
              <button className="btn-primary" onClick={handleSave}><Save size={16} /> <span>Save Changes</span></button>
            </div>

            <div className="settings-grid">
              <div className="settings-group">
                <label className="settings-label">GLOBAL SIMULATION SPEED</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                  <input 
                    type="range" 
                    min="1" max="10" 
                    value={simSpeed} 
                    onChange={(e) => setSimSpeed(e.target.value)}
                    style={{ flex: 1, accentColor: 'var(--accent-cyan)' }}
                  />
                  <span className="cyan font-mono" style={{ minWidth: '3ch' }}>{simSpeed}x</span>
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  Accelerates real-time telemetry updates and AI Insight calculations.
                </p>
              </div>

              <div className="settings-group">
                <label className="settings-label">DATA RETENTION POLICY</label>
                <select defaultValue="90">
                  <option value="30">30 Days (Standard)</option>
                  <option value="90">90 Days (Deep Audit)</option>
                  <option value="365">1 Year (Compliance)</option>
                </select>
              </div>

              <div className="health-grid" style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <MetricBox label="DB LATENCY" value={`${metrics.dbLatency}ms`} icon={<Database size={14}/>} />
                <MetricBox label="API UPTIME" value={`${metrics.apiUptime.toFixed(2)}%`} icon={<Clock size={14}/>} />
                <MetricBox label="NODE STATUS" value={metrics.nodeSync} icon={<Activity size={14}/>} status="ok" />
              </div>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="settings-pane animate-fadeIn">
            <div className="card-header">
              <h3>Security & Access</h3>
              <Shield size={20} className="purple" />
            </div>
            <div className="settings-list">
              <ToggleItem label="Biometric Hardware Lock" desc="Require fingerprint scan for critical batch overrides" />
              <ToggleItem label="Multi-factor Auth" desc="SMS or email verification for admin logins" checked />
              <ToggleItem label="End-to-end Encryption" desc="Enforce AES-256 for all edge-to-cloud telemetry" checked />
            </div>
          </div>
        );
      case 'audit':
        return (
          <div className="settings-pane animate-fadeIn">
            <div className="card-header">
              <h3>System Audit Log</h3>
              <History size={18} className="blue" />
            </div>
            <div className="audit-log">
              <AuditItem time="14:02:11" action="THRESHOLD_CHANGE" user="Admin" detail="Temp. tolerance ±2°C" />
              <AuditItem time="11:45:00" action="BATCH_OVERRIDE" user="Rajveer" detail="Batch B-091 manually resumed" />
              <AuditItem time="09:30:15" action="LOGIN_SUCCESS" user="Admin" detail="Source: IP 192.168.1.45" />
            </div>
          </div>
        );
      default:
        return <div className="text-secondary" style={{ padding: '2rem', textAlign: 'center' }}>Module coming soon...</div>;
    }
  };

  return (
    <div className="page-content">
      <div className="settings-layout">
        <aside className="settings-nav glass-card">
          <div className="nav-menu">
            <button className={`nav-item ${activeTab === 'system' ? 'active' : ''}`} onClick={() => setActiveTab('system')}>
               <Settings size={18} /> <span>System</span>
            </button>
            <button className={`nav-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
               <Shield size={18} /> <span>Security</span>
            </button>
            <button className={`nav-item ${activeTab === 'audit' ? 'active' : ''}`} onClick={() => setActiveTab('audit')}>
               <History size={18} /> <span>Audit Log</span>
            </button>
            <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
               <User size={18} /> <span>Admin Profile</span>
            </button>
          </div>
        </aside>

        <main className="settings-main glass-card">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const MetricBox = ({ label, value, icon, status }) => (
  <div className="batch-stat-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.4)' }}>
      {icon}
      <span style={{ fontSize: '0.6rem', fontWeight: 600 }}>{label}</span>
    </div>
    <span style={{ fontSize: '1rem', fontWeight: 800, color: status === 'ok' ? 'var(--accent-teal)' : 'var(--text-primary)' }}>{value}</span>
  </div>
);

const ToggleItem = ({ label, desc, checked }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div>
      <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{desc}</p>
    </div>
    <div style={{ padding: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', width: '40px', cursor: 'pointer' }}>
      <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: checked ? 'var(--accent-cyan)' : 'gray', transform: checked ? 'translateX(16px)' : 'translateX(0)', transition: '0.2s' }}></div>
    </div>
  </div>
);

const AuditItem = ({ time, action, user, detail }) => (
  <div style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'grid', gridTemplateColumns: 'minmax(80px, auto) 1fr auto', gap: '1rem', alignItems: 'center' }}>
    <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{time}</span>
    <div>
      <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>{action} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>by {user}</span></p>
      <p style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>{detail}</p>
    </div>
    <span className="dot small" style={{ background: 'var(--accent-teal)', opacity: 0.6 }}></span>
  </div>
);

export default AdminSettings;
