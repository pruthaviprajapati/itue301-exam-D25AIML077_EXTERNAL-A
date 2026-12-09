import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './AgentPanel.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const AgentPanel = () => {
  const { token } = useAuth();
  const [message, setMessage] = useState('');

  const handleStatusUpdate = async (parcelId, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/parcels/${parcelId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setMessage(`Status updated to ${newStatus}`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="page-container">
      <h2>Agent Panel</h2>
      <p className="agent-desc">Manage parcel status updates from here.</p>
      {message && <div className="success-message">{message}</div>}
      <div className="agent-placeholder">
        <h3>Status Update Panel</h3>
        <p>Enter a Parcel ID and select new status to update.</p>
        <AgentUpdateForm onUpdate={handleStatusUpdate} token={token} />
      </div>
    </div>
  );
};

const AgentUpdateForm = ({ onUpdate, token }) => {
  const [parcelId, setParcelId] = useState('');
  const [status, setStatus] = useState('in-transit');

  return (
    <div className="agent-form">
      <input
        placeholder="Parcel _id"
        value={parcelId}
        onChange={e => setParcelId(e.target.value)}
        style={{ padding: '8px', marginRight: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
      />
      <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: '8px', marginRight: '10px' }}>
        <option value="in-transit">In-Transit</option>
        <option value="out-for-delivery">Out-for-Delivery</option>
        <option value="delivered">Delivered</option>
      </select>
      <button className="btn btn-primary" onClick={() => onUpdate(parcelId, status)}>Update Status</button>
    </div>
  );
};

export default AgentPanel;
