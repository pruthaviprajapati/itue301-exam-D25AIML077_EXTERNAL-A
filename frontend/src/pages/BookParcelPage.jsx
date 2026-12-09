import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './BookParcelPage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const computeCharge = (weightKg, serviceType) => {
  const w = parseFloat(weightKg) || 0;
  const base = 50 + 20 * w;
  return Math.round(serviceType === 'express' ? base * 1.5 : base);
};

const BookParcelPage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({ originHubId: '', destinationCity: '', weightKg: '', serviceType: 'standard' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/v1/hubs`)
      .then(r => r.json())
      .then(d => setHubs(d.hubs || d))
      .catch(() => {});
  }, []);

  const estimatedCharge = computeCharge(form.weightKg, form.serviceType);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/parcels`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');
      setSuccess(`Parcel booked! Tracking ID: ${data.parcel?.trackingId || data.trackingId}`);
      setForm({ originHubId: '', destinationCity: '', weightKg: '', serviceType: 'standard' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Book a Parcel</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label>Origin Hub</label>
          <select name="originHubId" value={form.originHubId} onChange={handleChange} required>
            <option value="">Select Hub</option>
            {hubs.map(h => <option key={h._id} value={h._id}>{h.name} - {h.city}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Destination City</label>
          <input name="destinationCity" value={form.destinationCity} onChange={handleChange} required placeholder="e.g. Mumbai" />
        </div>
        <div className="form-group">
          <label>Weight (kg)</label>
          <input type="number" name="weightKg" value={form.weightKg} onChange={handleChange} required min="0.1" max="30" step="0.1" />
        </div>
        <div className="form-group">
          <label>Service Type</label>
          <select name="serviceType" value={form.serviceType} onChange={handleChange}>
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </div>
        <div className="charge-display">
          <strong>Estimated charge: ₹{estimatedCharge}</strong>
        </div>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Booking...' : 'Book Parcel'}
        </button>
      </form>
    </div>
  );
};

export default BookParcelPage;
