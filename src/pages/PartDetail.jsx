import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, History, Layers, Box, Activity } from 'lucide-react';

const PartDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const part = {
    id: id || 'ST-00482',
    name: 'Heat Treated Bolt M12',
    material: 'Steel 4140',
    batch: 'B-091',
    origin: 'Forge Plant A',
    history: [
      { stage: 'Registered', time: '14 Jun 2025, 08:30', user: 'System', status: 'ok' },
      { stage: 'Machining', time: '14 Jun 2025, 10:15', user: 'Operator A', status: 'ok' },
      { stage: 'Heat Treatment', time: '14 Jun 2025, 14:00', user: 'Rajveer', status: 'ok' },
      { stage: 'Quality Check', time: '14 Jun 2025, 16:30', user: 'Inspector X', status: 'active' },
    ]
  };

  return (
    <div className="page-content">
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="glass-card">
          <div className="card-header">
            <h3>Part Identification</h3>
            <span className="badge-outline">ID: {part.id}</span>
          </div>
          
          <div className="detail-grid" style={{ marginBottom: '2rem' }}>
            <div className="detail-item">
              <label>DESCRIPTION</label>
              <p>{part.name}</p>
            </div>
            <div className="detail-item">
              <label>MATERIAL</label>
              <p>{part.material}</p>
            </div>
            <div className="detail-item">
              <label>BATCH ORIGIN</label>
              <p>{part.batch} / {part.origin}</p>
            </div>
          </div>

          <div className="genealogy-section">
            <h4>Production Genealogy</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
              <div onClick={() => navigate('/part/RAW-STL-4140')} className="tree-node clickable">
                <Layers size={14} className="purple" />
                <span>Parent: Raw Steel 4140 (Batch 44)</span>
              </div>
              <div className="tree-connector-v"></div>
              <div className="tree-node active">
                <Box size={14} className="cyan" />
                <span>Current: {part.id}</span>
              </div>
              <div className="tree-connector-v"></div>
              <div onClick={() => navigate('/part/SUB-ASSY-99')} className="tree-node clickable">
                <Activity size={14} className="blue" />
                <span>Child: Sub-Assembly 99B</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="card-header">
            <h3>Genealogy Timeline</h3>
            <History size={18} color="var(--text-secondary)" />
          </div>
          <div className="timeline">
            {part.history.map((h, i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${h.status}`}></div>
                <div className="timeline-content">
                  <p className="stage font-semibold">{h.stage}</p>
                  <p className="time">{h.time} • {h.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartDetail;
