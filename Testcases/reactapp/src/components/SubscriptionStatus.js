import React, { useState } from 'react';
import { useParams, useHistory, Link } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';

const SubscriptionStatus = () => {
  const { id } = useParams();
  const { getSubscriptionById, updateSubscriptionStatus } = useSubscription();
  const subscription = getSubscriptionById(id);
  const [status, setStatus] = useState(subscription?.status || 'Active');
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSubscriptionStatus(id, status);
    history.push(`/subscription/${id}`);
  };

  if (!subscription) {
    return (
      <div className="container">
        <div className="card text-center">
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
          <h2>Subscription not found!</h2>
          <p style={{ color: '#6c757d', marginBottom: '24px' }}>
            The subscription you're looking for doesn't exist.
          </p>
          <Link to="/" className="btn">
            Back to Subscriptions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '40px auto' }}>
        <div className="text-center mb-4">
          <h2>Update Subscription Status</h2>
          <p style={{ color: '#6c757d' }}>
            Change the status of <strong>{subscription.name}</strong>
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ 
              display: 'block', 
              marginBottom: '16px', 
              fontWeight: '600',
              color: '#2c3e50'
            }}>
              Select New Status
            </label>
            
            <select 
              className="form-control" 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'flex-end',
            marginTop: '32px'
          }}>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => history.push(`/subscription/${id}`)}
            >
              Cancel
            </button>
            <button type="submit" className="btn">
              Update Status
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionStatus;