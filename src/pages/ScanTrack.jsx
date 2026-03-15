import React, { useState, useEffect } from 'react';
import { Camera, QrCode, ShieldCheck, AlertCircle, History } from 'lucide-react';

const ScanTrack = () => {
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState(null);

  const startScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setLastScan({
        id: 'ST-' + Math.floor(10000 + Math.random() * 90000),
        timestamp: new Date().toLocaleTimeString(),
        status: 'Verified',
        location: 'Final Inspection Bay'
      });
    }, 2000);
  };

  return (
    <div className="page-content">
      <div className="dashboard-grid">
        <div className="glass-card scan-viewport-container">
          <div className="card-header">
            <h3>QR / AR Scanner</h3>
            <span className="badge-outline">CAMERA ACTIVE</span>
          </div>
          <div className={`scan-viewport ${scanning ? 'scanning' : ''}`}>
            {!scanning && !lastScan && (
              <div className="scan-placeholder" onClick={startScan}>
                <Camera size={48} color="var(--accent-cyan)" />
                <p>Tap to initialize camera</p>
              </div>
            )}
            {scanning && (
              <div className="scan-animation">
                <div className="scan-line"></div>
                <QrCode size={120} color="rgba(0, 229, 188, 0.2)" />
              </div>
            )}
            {lastScan && !scanning && (
              <div className="scan-result-overlay">
                <ShieldCheck size={48} color="var(--accent-teal)" />
                <h4>SCRAN SUCCESSFUL</h4>
                <p className="cyan">{lastScan.id}</p>
                <button className="btn-outline" onClick={() => setLastScan(null)}>Reset Camera</button>
              </div>
            )}
          </div>
          <div className="scan-controls">
            <button className="btn-primary" onClick={startScan} disabled={scanning}>
              {scanning ? 'System Scanning...' : 'Start Manual Scan'}
            </button>
          </div>
        </div>

        <div className="glass-card scan-history">
          <div className="card-header">
            <h3>Recent Scans</h3>
            <History size={18} color="var(--text-secondary)" />
          </div>
          <div className="activity-list">
            {[
              { id: 'ST-00482', loc: 'Heat Out', time: '09:38', status: 'success' },
              { id: 'ST-00441', loc: 'Coating In', time: '09:10', status: 'success' },
              { id: 'ST-00399', loc: 'Inspection', time: '08:42', status: 'alert' },
            ].map((scan, i) => (
              <div key={i} className="activity-item">
                <div className={`icon-box ${scan.status === 'success' ? 'scan' : 'fail'}`}>
                  {scan.status === 'success' ? <ShieldCheck size={16} /> : <AlertCircle size={16} />}
                </div>
                <div className="activity-text">
                  <p className="cyan">{scan.id}</p>
                  <span>{scan.loc} • {scan.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanTrack;
