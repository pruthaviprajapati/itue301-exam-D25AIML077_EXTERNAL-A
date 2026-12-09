import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ParcelCard from '../components/ParcelCard';
import './MyParcelsPage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const MyParcelsPage = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchParcels = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/api/v1/parcels/my`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 401) { logout(); navigate('/'); return; }
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load');
        setParcels(data.parcels || data);
      } catch (err) {
        setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchParcels();
  }, [token]);

  const handleCancel = async (trackingId) => {
    const parcel = parcels.find(p => p.trackingId === trackingId);
    if (!parcel) return;
    try {
      const res = await fetch(`${API_URL}/api/v1/parcels/${parcel._id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setParcels(prev => prev.map(p => p.trackingId === trackingId ? { ...p, ...data.parcel } : p));
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredParcels = filter === 'all' ? parcels : parcels.filter(p => p.status === filter);

  return (
    <div className="page-container">
      <h2>My Parcels</h2>
      <div className="filter-bar">
        <label>Filter by status: </label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="booked">Booked</option>
          <option value="in-transit">In-Transit</option>
          <option value="out-for-delivery">Out-for-Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      {loading && <div className="loading">Loading your parcels...</div>}
      {error && <div className="error-message">{error}</div>}
      {!loading && !error && filteredParcels.length === 0 && <p className="no-parcels">No parcels found.</p>}
      {filteredParcels.map(parcel => (
        <ParcelCard
          key={parcel._id}
          trackingId={parcel.trackingId}
          destinationCity={parcel.destinationCity}
          weightKg={parcel.weightKg}
          serviceType={parcel.serviceType}
          status={parcel.status}
          charge={parcel.charge}
          onCancel={handleCancel}
        />
      ))}
    </div>
  );
};

export default MyParcelsPage;
