import React, { useEffect, useState } from 'react';
import { X, Activity, Thermometer, Gauge, Zap } from 'lucide-react';

const TelemetryModal = ({ isOpen, onClose, logEntry }) => {
  const [sensors, setSensors] = useState({
    temp: 852.4,
    pressure: 12.2,
    vibration: 0.045,
    power: 14.8
  });

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSensors(prev => ({
        temp: prev.temp + (Math.random() - 0.5) * 2,
        pressure: prev.pressure + (Math.random() - 0.5) * 0.4,
        vibration: Math.random() * 0.1,
        power: 14.5 + Math.random() * 0.6
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen || !logEntry) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-card modal-content telemetry-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Activity size={20} className="cyan" />
            <h3 style={{ margin: 0 }}>Telemetry: {logEntry.part}</h3>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="telemetry-info" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          <span className="text-secondary">Stage:</span> <strong>{logEntry.stage}</strong>
          <span className="text-secondary" style={{ marginLeft: '1rem' }}>Time:</span> <strong>{logEntry.time}</strong>
        </div>

        <div className="sensor-grid">
          <SensorCard 
            icon={<Thermometer size={18} />} 
            label="CHAMBER TEMP" 
            value={`${sensors.temp.toFixed(1)}°C`} 
            color="orange"
            graphColor="#ff9f43"
          />
          <SensorCard 
            icon={<Gauge size={18} />} 
            label="PRESSURE" 
            value={`${sensors.pressure.toFixed(2)} MPa`} 
            color="cyan"
            graphColor="#00e5bc"
          />
          <SensorCard 
            icon={<Zap size={18} />} 
            label="LOAD" 
            value={`${sensors.power.toFixed(1)} kW`} 
            color="purple"
            graphColor="#a29bfe"
          />
          <SensorCard 
            icon={<Activity size={18} />} 
            label="VIBRATION" 
            value={`${sensors.vibration.toFixed(3)} G`} 
            color="blue"
            graphColor="#0984e3"
          />
        </div>

        <div className="live-status" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div className="status-dot teal" style={{ width: '8px', height: '8px' }}></div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>SENSOR DATA STREAM ACTIVE</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Historical correlation: Data matches profile 4140-HT for forging precision.
          </p>
        </div>
      </div>
    </div>
  );
};

const SensorCard = ({ icon, label, value, color, graphColor }) => (
  <div className="sensor-card" style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: `var(--accent-${color})`, marginBottom: '0.5rem' }}>
      {icon}
      <span style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em' }}>{label}</span>
    </div>
    <div style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{value}</div>
    <div style={{ height: '30px', display: 'flex', alignItems: 'flex-end', gap: '2px' }}>
      {[0.4, 0.6, 0.3, 0.7, 0.5, 0.8, 0.6, 0.9, 0.7].map((h, i) => (
        <div key={i} style={{ flex: 1, height: `${h * 100}%`, background: graphColor, opacity: 0.3 + (h * 0.7), borderRadius: '1px' }}></div>
      ))}
    </div>
  </div>
);

export default TelemetryModal;
