import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, QrCode, ClipboardList, Package, FileText, CheckCircle, Search, BarChart3, Settings, LogOut, Zap, Activity } from 'lucide-react';

const Sidebar = ({ toggleContrast, contrastActive }) => {
  const menuItems = [
    { label: 'MAIN', type: 'label' },
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/scan', label: 'Scan & Track', icon: QrCode },
    { path: '/register', label: 'Part Registration', icon: ClipboardList },
    { path: '/batches', label: 'Batch Management', icon: Package },
    { label: 'PRODUCTION', type: 'label' },
    { path: '/logs', label: 'Process Stage Log', icon: FileText },
    { path: '/inspection', label: 'Quality Inspection', icon: CheckCircle },
    { label: 'REPORTS', type: 'label' },
    { path: '/reports', label: 'Reports & Analytics', icon: BarChart3 },
    { path: '/settings', label: 'Admin / Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-text">
          <h1>Smart<span>Trace</span></h1>
          <p>MSME Traceability v2.1</p>
        </div>
      </div>
      
      <nav className="nav-menu">
        {menuItems.map((item, i) => (
          item.type === 'label' ? (
            <p key={i} className="nav-label">{item.label}</p>
          ) : (
            <NavLink 
              key={i} 
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          )
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className={`contrast-toggle ${contrastActive ? 'active' : ''}`}
          onClick={toggleContrast}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem',
            background: contrastActive ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
            color: contrastActive ? '#000' : 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.85rem',
            marginBottom: '1rem'
          }}
        >
          <Search size={16} />
          <span>High Contrast</span>
        </button>
        <div className="user-profile">
          <div className="avatar">RV</div>
          <div className="user-info">
            <p className="user-name">Rajveer Choudhary</p>
            <p className="user-role">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
