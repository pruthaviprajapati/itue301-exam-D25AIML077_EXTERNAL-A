import './ParcelCard.css';

const ParcelCard = ({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) => {
  // Color map for status badges
  const statusColors = {
    'booked': '#007bff',
    'in-transit': '#fd7e14',
    'out-for-delivery': '#6f42c1',
    'delivered': '#28a745',
    'cancelled': '#6c757d'
  };

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <h3>Tracking ID: {trackingId}</h3>
        <span 
          className="status-badge" 
          style={{ backgroundColor: statusColors[status] || '#6c757d' }}
        >
          {status.toUpperCase()}
        </span>
      </div>
      
      <div className="parcel-card-body">
        <div className="parcel-info">
          <span className="info-label">Destination:</span>
          <span className="info-value">{destinationCity}</span>
        </div>
        
        <div className="parcel-info">
          <span className="info-label">Weight:</span>
          <span className="info-value">{weightKg} kg</span>
        </div>
        
        <div className="parcel-info">
          <span className="info-label">Service Type:</span>
          <span className="info-value">
            {serviceType}
            {serviceType === 'express' && (
              <span className="express-tag">EXPRESS</span>
            )}
          </span>
        </div>
        
        <div className="parcel-info">
          <span className="info-label">Charge:</span>
          <span className="info-value">₹{charge}</span>
        </div>
      </div>
      
      {status === 'booked' && (
        <div className="parcel-card-footer">
          <button 
            className="btn btn-danger" 
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default ParcelCard;
