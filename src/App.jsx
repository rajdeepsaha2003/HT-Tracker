import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import PartRegistration from './pages/PartRegistration';
import ScanTrack from './pages/ScanTrack';
import BatchManagement from './pages/BatchManagement';
import ProcessLog from './pages/ProcessLog';
import QualityInspection from './pages/QualityInspection';
import Reports from './pages/Reports';
import AdminSettings from './pages/AdminSettings';
import PartDetail from './pages/PartDetail';

import { NotificationProvider } from './context/NotificationContext';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NotificationProvider>
      <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!isLoggedIn ? <Login onLogin={() => setIsLoggedIn(true)} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={isLoggedIn ? <Layout /> : <Navigate to="/login" />}
        >
          <Route index element={<Dashboard />} />
          <Route path="scan" element={<ScanTrack />} />
          <Route path="register" element={<PartRegistration />} />
          <Route path="batches" element={<BatchManagement />} />
          <Route path="logs" element={<ProcessLog />} />
          <Route path="inspection" element={<QualityInspection />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="part/:id" element={<PartDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </NotificationProvider>
  );
}

export default App;
