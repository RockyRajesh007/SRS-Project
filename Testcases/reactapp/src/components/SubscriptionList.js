import React from 'react';
import { Link } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';

const SubscriptionList = () => {
  const { subscriptions } = useSubscription();

  const getStatusBadge = (status) => {
    const statusClass = `status-badge status-Rs.{status.toLowerCase()}`;
    return <span className={statusClass}>{status}</span>;
  };

  return (
    <div className="container">
      <div className="card">
        <div className="text-center mb-4">
          <h1>Subscription List</h1>
          <p style={{ color: '#6c757d', fontSize: '16px' }}>
            Manage all your subscriptions in one place
          </p>
        </div>
        
        {subscriptions.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
            <h3>No subscriptions yet</h3>
            <p>Start by adding your first subscription to keep track of your expenses.</p>
            <Link to="/add-subscription" className="btn mt-4">
              Add Your First Subscription
            </Link>
          </div>
        ) : (
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px',
              paddingBottom: '16px',
              borderBottom: '2px solid #e9ecef'
            }}>
              <h3>All Subscriptions ({subscriptions.length})</h3>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>
                Total: Rs.{subscriptions.reduce((sum, sub) => sum + sub.price, 0).toFixed(2)}/month
              </div>
            </div>
            
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {subscriptions.map(subscription => (
                <li key={subscription.id} className="subscription-item">
                  <div style={{ flex: 1 }}>
                    <Link 
                      to={`/subscription/${subscription.id}`}
                      className="subscription-name"
                    >
                      {subscription.name}
                    </Link>
                    <span> - {subscription.status}</span>
                  </div>
                  <div className="price">
                    Rs.{subscription.price}/mo
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionList;