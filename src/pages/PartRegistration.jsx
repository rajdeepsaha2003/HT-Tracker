import React, { useState } from 'react';
import { PlusCircle, Search, Filter } from 'lucide-react';

const PartRegistration = () => {
  const [formData, setFormData] = useState({
    partId: 'ST-' + Math.floor(10000 + Math.random() * 90000),
    partName: '',
    material: 'Steel 4140',
    batchId: 'B-102',
    processType: 'Heat Treatment'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Part ' + formData.partId + ' registered successfully!');
  };

  return (
    <div className="page-content">
      <div className="glass-card registration-card">
        <div className="card-header">
          <div className="header-info">
            <h3>New Part Entry</h3>
            <p>Define attributes for a new traceable item</p>
          </div>
          <button className="btn-primary" onClick={handleSubmit}>
            <PlusCircle size={18} />
            <span>Register Part</span>
          </button>
        </div>

        <form className="registration-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>GENERATE PART TAG / ID</label>
              <input 
                type="text" 
                value={formData.partId} 
                readOnly 
                className="input-readonly"
              />
            </div>
            <div className="form-group">
              <label>PART NAME / DESCRIPTION</label>
              <input 
                type="text" 
                placeholder="e.g. Hexagonal Bolt M12" 
                onChange={(e) => setFormData({...formData, partName: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>MATERIAL SPECIFICATION</label>
              <select onChange={(e) => setFormData({...formData, material: e.target.value})}>
                <option>Steel 4140</option>
                <option>Aluminum 6061</option>
                <option>Titanium Grade 5</option>
                <option>Stainless Steel 304</option>
              </select>
            </div>
            <div className="form-group">
              <label>ASSIGN TO BATCH</label>
              <input 
                type="text" 
                value={formData.batchId}
                onChange={(e) => setFormData({...formData, batchId: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>INITIAL PROCESS STAGE</label>
              <select onChange={(e) => setFormData({...formData, processType: e.target.value})}>
                <option>Forging / Casting</option>
                <option>Machining</option>
                <option>Heat Treatment</option>
                <option>Surface Coating</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      <div className="glass-card table-card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <h3>Recent Registrations</h3>
          <div className="header-actions">
            <div className="search-box">
              <Search size={16} />
              <input type="text" placeholder="Search parts..." />
            </div>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>PART ID</th>
              <th>DESCRIPTION</th>
              <th>MATERIAL</th>
              <th>BATCH</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'ST-88291', name: 'Anchor Bolt', mat: 'Steel 4140', batch: 'B-099', status: 'Registered' },
              { id: 'ST-88292', name: 'Coupling Plate', mat: 'Al 6061', batch: 'B-100', status: 'In Process' },
              { id: 'ST-88293', name: 'Gear Shaft', mat: 'Ti Grade 5', batch: 'B-101', status: 'Registered' },
            ].map(row => (
              <tr key={row.id}>
                <td className="cyan">{row.id}</td>
                <td>{row.name}</td>
                <td>{row.mat}</td>
                <td>{row.batch}</td>
                <td><span className="badge-outline">{row.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PartRegistration;
