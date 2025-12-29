import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';

const AddSubscription = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('Active');
  const { addSubscription } = useSubscription();
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    addSubscription({
      name,
      price: parseFloat(price),
      status,
    });
    history.push('/');
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '40px auto' }}>
        <div className="text-center mb-4">
          <h2>Add New Subscription</h2>
          <p style={{ color: '#6c757d' }}>
            Keep track of your recurring expenses
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#2c3e50'
            }}>
              Subscription Name
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Subscription Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#2c3e50'
            }}>
              Price
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="form-control"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#2c3e50'
            }}>
              Status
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
              onClick={() => history.push('/')}
            >
              Cancel
            </button>
            <button type="submit" className="btn">
              Add Subscription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSubscription;