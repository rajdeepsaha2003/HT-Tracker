import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import ShortcutModal from './ShortcutModal';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  const getPageTitle = (path) => {
    switch(path) {
      case '/': return 'Dashboard';
      case '/scan': return 'Scan & Track';
      case '/register': return 'Part Registration';
      case '/batches': return 'Batch Management';
      case '/logs': return 'Process Stage Log';
      case '/inspection': return 'Quality Inspection';
      case '/reports': return 'Reports & Analytics';
      case '/settings': return 'Admin / Settings';
      default: return 'Traceability System';
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '?') setShowShortcuts(prev => !prev);
      if (e.key === 'Escape') setShowShortcuts(false);
      
      // Alt + D/S/R/B
      if (e.altKey && e.key === 'd') navigate('/');
      if (e.altKey && e.key === 's') navigate('/scan');
      if (e.altKey && e.key === 'r') navigate('/register');
      if (e.altKey && e.key === 'b') navigate('/batches');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', highContrast ? 'high-contrast' : 'default');
  }, [highContrast]);

  return (
    <div className={`dashboard-layout ${highContrast ? 'high-contrast' : ''}`}>
      <Sidebar toggleContrast={() => setHighContrast(!highContrast)} contrastActive={highContrast} />
      <main className="main-content">
        <Header title={getPageTitle(location.pathname)} />
        <Outlet />
      </main>
      <ShortcutModal isOpen={showShortcuts} onClose={() => setShowShortcuts(false)} />
    </div>
  );
};

export default Layout;
