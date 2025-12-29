import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';

const SubscriptionDetails = () => {
  const { id } = useParams();
  const { getSubscriptionById } = useSubscription();
  const subscription = getSubscriptionById(id);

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
      <div className="card" style={{ maxWidth: '800px', margin: '40px auto' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: '32px'
        }}>
          <div>
            <h1 style={{ marginBottom: '8px' }}>{subscription.name}</h1>
            <p>Price: {subscription.price}</p>
            <p>Status: {subscription.status}</p>
          </div>
          <div className="price" style={{ fontSize: '32px' }}>
            ${subscription.price}/mo
          </div>
        </div>
        
        <div className="grid grid-2" style={{ marginBottom: '32px' }}>
          <div style={{
            padding: '24px',
            background: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>💰</div>
            <h3>Monthly Cost</h3>
            <div className="price">${subscription.price}</div>
          </div>
          
          <div style={{
            padding: '24px',
            background: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📅</div>
            <h3>Annual Cost</h3>
            <div className="price">${(subscription.price * 12).toFixed(2)}</div>
          </div>
        </div>
        
        <div style={{ 
          display: 'flex', 
          gap: '12px', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link 
            to={`/subscription-status/${subscription.id}`}
            className="btn"
          >
            Update Subscription Status
          </Link>
          <Link 
            to="/" 
            className="btn btn-secondary"
          >
            Back to Subscription List
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionDetails;