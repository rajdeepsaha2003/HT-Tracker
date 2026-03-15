import React, { useState } from 'react';
import { Layers, MoreVertical, ExternalLink } from 'lucide-react';
import BatchDetailModal from '../components/BatchDetailModal';

const BatchManagement = () => {
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const batches = [
    { id: 'B-091', parts: 240, stage: 'Heat Treatment', progress: 65, status: 'Critical', color: 'orange' },
    { id: 'B-095', parts: 180, stage: 'Coating', progress: 40, status: 'Active', color: 'cyan' },
    { id: 'B-100', parts: 320, stage: 'Registered', progress: 10, status: 'Pending', color: 'purple' },
    { id: 'B-102', parts: 120, stage: 'Inspection', progress: 95, status: 'Active', color: 'blue' },
  ];

  const handleRowClick = (batch) => {
    setSelectedBatch(batch);
    setIsModalOpen(true);
  };

  return (
    <div className="page-content">
      <div className="glass-card">
        <div className="card-header">
          <div className="header-info">
            <h3>Active Batches</h3>
            <p>Monitor progress across all production lines</p>
          </div>
          <button className="btn-primary"><span>+ New Batch</span></button>
        </div>

        <div className="batch-list">
          <table className="data-table">
            <thead>
              <tr>
                <th>BATCH ID</th>
                <th>QUANTITY</th>
                <th>CURRENT STAGE</th>
                <th>PROGRESS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {batches.map(batch => (
                <tr key={batch.id} onClick={() => handleRowClick(batch)} className="clickable-row">
                  <td className="cyan font-mono">{batch.id}</td>
                  <td>{batch.parts} units</td>
                  <td>{batch.stage}</td>
                  <td style={{ minWidth: '150px' }}>
                    <div className="progress-container">
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${batch.progress}%`, background: `var(--accent-${batch.color})` }}></div>
                      </div>
                      <span className="progress-text">{batch.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${batch.color}`}>{batch.status}</span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn"><ExternalLink size={14} /></button>
                      <button className="icon-btn"><MoreVertical size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <BatchDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        batch={selectedBatch} 
      />
    </div>
  );
};

export default BatchManagement;
