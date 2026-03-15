import React from 'react';
import { BarChart3, TrendingUp, Download, PieChart, Activity } from 'lucide-react';

const Reports = () => {
  return (
    <div className="page-content">
      <div className="metrics-grid">
        {[
          { label: 'EFFICIENCY', value: '94.2%', sub: '+2.1% this month', color: 'teal' },
          { label: 'DOWNTIME', value: '12h 40m', sub: 'Low priority alerts', color: 'orange' },
          { label: 'SCRAP RATE', value: '0.45%', sub: 'Target: < 1.0%', color: 'blue' },
          { label: 'THROUGHPUT', value: '1.2k', sub: 'Units per day', color: 'purple' },
        ].map((metric, i) => (
          <div key={i} className="glass-card metric-card">
            <p className="metric-label">{metric.label}</p>
            <h3 className="metric-value">{metric.value}</h3>
            <p className={`metric-sub ${metric.color}`}>{metric.sub}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="glass-card">
          <div className="card-header">
            <h3>Production Analytics</h3>
            <div className="header-actions">
              <button className="btn-outline">Weekly</button>
              <button className="btn-outline active">Monthly</button>
            </div>
          </div>
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <BarChart3 size={120} color="var(--accent-cyan)" style={{ opacity: 0.1, marginBottom: '1rem' }} />
            <p>Advanced Charting Module Loading...</p>
          </div>
        </div>

        <div className="glass-card">
          <div className="card-header">
            <h3>Top Defects</h3>
            <PieChart size={18} color="var(--text-secondary)" />
          </div>
          <div className="activity-list">
            {[
              { label: 'Surface Scratch', count: 42, color: 'var(--accent-orange)' },
              { label: 'Dimension Deviation', count: 18, color: 'var(--accent-purple)' },
              { label: 'Hardness Failure', count: 12, color: 'var(--accent-blue)' },
            ].map((defect, i) => (
              <div key={i} className="summary-item">
                <span className="label">{defect.label}</span>
                <span className="value" style={{ color: defect.color }}>{defect.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
