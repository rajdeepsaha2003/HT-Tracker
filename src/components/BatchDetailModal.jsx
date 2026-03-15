import React, { useState } from 'react';
import { X, Layers, Box, Play, Pause, AlertTriangle } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const BatchDetailModal = ({ isOpen, onClose, batch }) => {
  const { addNotification } = useNotifications();
  const [isPaused, setIsPaused] = useState(false);

  const togglePause = () => {
    setIsPaused(!isPaused);
    addNotification(`Batch ${batch.id} ${!isPaused ? 'Paused' : 'Resumed'}`, !isPaused ? 'alert' : 'info');
  };

  if (!isOpen || !batch) return null;

  const parts = [
    { id: `${batch.id}-001`, status: 'PASS', time: '2m ago' },
    { id: `${batch.id}-002`, status: 'FAIL', time: '5m ago' },
    { id: `${batch.id}-003`, status: 'PASS', time: '8m ago' },
    { id: `${batch.id}-004`, status: 'PASS', time: '12m ago' },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-card modal-content batch-detail-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Layers size={20} className={batch.color} />
            <h3 style={{ margin: 0 }}>Batch Detail: {batch.id}</h3>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="batch-stat-box">
            <span className="text-secondary">Stage</span>
            <p className="font-semibold">{batch.stage}</p>
          </div>
          <div className="batch-stat-box">
            <span className="text-secondary">Quantity</span>
            <p className="font-semibold">{batch.parts} Units</p>
          </div>
        </div>

        <div className="batch-controls" style={{ marginBottom: '2rem' }}>
          <button 
            className={`btn-primary w-full ${isPaused ? 'paused' : ''}`}
            onClick={togglePause}
            style={{ background: isPaused ? 'var(--accent-orange)' : '' }}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            <span>{isPaused ? 'RESUME PRODUCTION' : 'PAUSE PRODUCTION'}</span>
          </button>
        </div>

        <h4>Component Tracking</h4>
        <div className="parts-mini-list">
          {parts.map(p => (
            <div key={p.id} className="part-mini-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Box size={14} className="text-secondary" />
                <span className="font-mono" style={{ fontSize: '0.8rem' }}>{p.id}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="text-secondary" style={{ fontSize: '0.75rem' }}>{p.time}</span>
                <span className={`badge-pill ${p.status === 'FAIL' ? 'fail' : 'pass'}`}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BatchDetailModal;
