import React, { useState } from 'react';
import { History, Filter, Download, Activity } from 'lucide-react';
import TelemetryModal from '../components/TelemetryModal';

const ProcessLog = () => {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const logs = [
    { id: 1, part: 'ST-88291', stage: 'Heat Treatment', user: 'Rajveer', time: '19:42:10', status: 'Completed', detail: 'Temperature held at 850°C for 2hrs' },
    { id: 2, part: 'ST-88292', stage: 'Machining', user: 'Operator A', time: '19:35:05', status: 'Completed', detail: 'Dimensional check passed' },
    { id: 3, part: 'ST-88293', stage: 'Forging', user: 'Operator B', time: '19:22:15', status: 'Alert', detail: 'Material inconsistency detected' },
    { id: 4, part: 'ST-88288', stage: 'Coating', user: 'Rajveer', time: '19:10:00', status: 'Completed', detail: 'Zinc plating applied (12μm)' },
  ];

  const handleRowClick = (log) => {
    setSelectedEntry(log);
    setIsModalOpen(true);
  };

  return (
    <div className="page-content">
      <div className="glass-card">
        <div className="card-header">
          <div className="header-info">
            <h3>Process Stage Log</h3>
            <p>Click any entry to view real-time telemetry</p>
          </div>
          <div className="header-actions">
            <button className="btn-outline"><Download size={14} /> <span>Export CSV</span></button>
            <button className="btn-outline"><Filter size={14} /> <span>Filter</span></button>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>TIME</th>
              <th>PART ID</th>
              <th>STAGE</th>
              <th>OPERATOR</th>
              <th>DETAILS</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id} onClick={() => handleRowClick(log)} className="clickable-row">
                <td className="font-mono" style={{ fontSize: '0.75rem' }}>{log.time}</td>
                <td className="cyan">{log.part}</td>
                <td>{log.stage}</td>
                <td>{log.user}</td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{log.detail}</td>
                <td><span className={`badge-outline ${log.status === 'Alert' ? 'orange' : 'teal'}`}>{log.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TelemetryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        logEntry={selectedEntry} 
      />
    </div>
  );
};

export default ProcessLog;
