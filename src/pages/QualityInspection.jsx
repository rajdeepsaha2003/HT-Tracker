import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

const QualityInspection = () => {
  const [inspected, setInspected] = useState(false);

  return (
    <div className="page-content">
      <div className="dashboard-grid">
        <div className="glass-card">
          <div className="card-header">
            <h3>Quality Checklist</h3>
            <span className="badge-outline">BATCH B-091</span>
          </div>
          
          <div className="checklist-container">
            {[
              'Visual surface inspection for cracks',
              'Dimensional accuracy (tolerance ±0.05mm)',
              'Hardness test (HRC 42-45 range)',
              'Thread pitch verification',
              'Coating thickness measurement'
            ].map((item, i) => (
              <div key={i} className="checklist-item">
                <input type="checkbox" id={`item-${i}`} />
                <label htmlFor={`item-${i}`}>{item}</label>
              </div>
            ))}
          </div>

          <div className="inspection-actions">
            <button className="btn-primary w-full" onClick={() => setInspected(true)}>
              <ShieldCheck size={18} />
              <span>Submit Inspection Report</span>
            </button>
          </div>

          {inspected && (
            <div className="glass-card result-card teal" style={{ marginTop: '1.5rem', background: 'rgba(16, 185, 129, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <CheckCircle color="var(--accent-teal)" />
                <div>
                  <h4 style={{ color: 'var(--accent-teal)' }}>Report Approved</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Part ST-00482 has passed all quality gates.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="glass-card">
          <div className="card-header">
            <h3>Inspection Metrics</h3>
            <span className="badge-outline">MONTHLY</span>
          </div>
          <div className="metrics-summary">
            <div className="summary-item">
              <span className="label">Items Passed</span>
              <span className="value teal">98.2%</span>
            </div>
            <div className="summary-item">
              <span className="label">Rejection Rate</span>
              <span className="value orange">1.8%</span>
            </div>
            <div className="summary-item">
              <span className="label">Avg. Hardness</span>
              <span className="value blue">44.2 HRC</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityInspection;
