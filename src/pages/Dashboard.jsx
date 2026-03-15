import React from 'react';
import { QrCode, Flame, Layers, ShieldCheck, Brain, Activity, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="page-content">
      <div className="metrics-grid">
        <MetricCard label="TOTAL PARTS" value="12,482" sub="+12% from yesterday" color="cyan" />
        <MetricCard label="ACTIVE BATCHS" value="18" sub="2 high priority" color="orange" />
        <MetricCard label="STATION EFFICIENCY" value="94.2%" sub="+2.1% this month" color="purple" />
        <MetricCard label="QUALITY PASS RATE" value="99.8%" sub="Target: 99.5%" color="blue" />
      </div>

      <div className="dashboard-grid">
        <div className="glass-card chart-card">
          <div className="card-header">
            <h3>Parts by Stage</h3>
            <span className="badge-outline">REAL-TIME</span>
          </div>
          <div className="bar-chart">
            <ChartBar height="60%" label="Registration" />
            <ChartBar height="85%" label="Machining" />
            <ChartBar height="40%" label="Heat Treat" />
            <ChartBar height="95%" label="Coating" />
            <ChartBar height="70%" label="Inspection" />
          </div>
        </div>

        <div className="glass-card activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <span className="badge-outline">LIVE FEED</span>
          </div>
          <div className="activity-list">
            <ActivityItem icon={<QrCode size={16} />} text="Part ST-88291 scanned at Heat Treatment" time="2 mins ago" type="scan" />
            <ActivityItem icon={<Flame size={16} />} text="Batch B-091 started Furnace Cycle #42" time="15 mins ago" type="fire" />
            <ActivityItem icon={<Layers size={16} />} text="Batch B-095 surface coating applied" time="45 mins ago" type="coat" />
            <ActivityItem icon={<ShieldCheck size={16} />} text="Part ST-88288 passed final inspection" time="1 hr ago" type="check" />
          </div>
        </div>
      </div>

      {/* AI Advisor Card - Hackathon Addition */}
      <div className="glass-card ai-advisor-card" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg, rgba(0, 229, 188, 0.05), rgba(0, 0, 0, 0.2))' }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="icon-box pulse-cyan" style={{ background: 'var(--accent-cyan)', color: '#000' }}>
              <Brain size={18} />
            </div>
            <h3>Smart Advisor (AI)</h3>
          </div>
          <span className="badge-outline" style={{ color: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)' }}>REAL-TIME ANALYSIS</span>
        </div>
        <div className="advisor-content">
          <div className="advisor-info">
            <p className="advisor-label">Bottleneck Prediction:</p>
            <p className="advisor-text">
              Based on current throughput of <span className="cyan">Batch B-091</span>, we predict a 15% delay in "Final Assembly" if furnace temperature isn't optimized for current environmental humidity. 
              <br/><br/>
              <span className="rec-text">Recommendation:</span> Increase airflow in Zone 3 or delay Batch B-100 start by 45 mins.
            </p>
          </div>
          <div className="advisor-actions">
            <button className="btn-primary advisor-btn">
              <span>Optimize Furnace</span>
              <Activity size={14} />
            </button>
            <button className="btn-outline advisor-btn">
              <span>Adjust Pipeline</span>
              <TrendingUp size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <h3>Production Pipeline</h3>
          <span className="badge-outline">ACROSS SHIFTS</span>
        </div>
        <div className="pipeline-flow">
          <PipelineStep value="82" label="Registration" color="var(--accent-cyan)" />
          <PipelineArrow />
          <PipelineStep value="54" label="Machining" color="var(--accent-orange)" />
          <PipelineArrow />
          <PipelineStep value="21" label="Heat Treat" color="var(--accent-purple)" />
          <PipelineArrow />
          <PipelineStep value="34" label="Coating" color="var(--accent-blue)" />
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, sub, color }) => (
  <div className="glass-card metric-card">
    <p className="metric-label">{label}</p>
    <div className="metric-value">{value}</div>
    <div className={`metric-sub ${color}`}>{sub}</div>
  </div>
);

const ChartBar = ({ height, label }) => (
  <div className="chart-column">
    <div className="bar" style={{ height, background: 'linear-gradient(to top, var(--accent-cyan), rgba(0, 229, 188, 0.2))' }}></div>
    <span>{label}</span>
  </div>
);

const ActivityItem = ({ icon, text, time, type }) => (
  <div className="activity-item">
    <div className={`icon-box ${type}`}>{icon}</div>
    <div className="activity-text">
      <p>{text}</p>
      <span>{time}</span>
    </div>
  </div>
);

const PipelineStep = ({ value, label, color }) => (
  <div className="pipeline-step">
    <h3>{value}</h3>
    <p>{label}</p>
    <div className="pipeline-bar" style={{ background: color, boxShadow: `0 0 10px ${color}` }}></div>
  </div>
);

const PipelineArrow = () => (
  <div className="pipeline-arrow">→</div>
);

export default Dashboard;
