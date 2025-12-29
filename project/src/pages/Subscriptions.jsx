import React, { useState } from 'react';

function Subscriptions({ members, setMembers }) {
  const [selectedMember, setSelectedMember] = useState('');
  const [newPlan, setNewPlan] = useState('Monthly');
  const [message, setMessage] = useState('');

  // Handle plan update
  const handleUpdatePlan = (e) => {
    e.preventDefault();
    
    if (!selectedMember) {
      setMessage('Please select a member');
      return;
    }

    // Update member's plan
    const updatedMembers = members.map(member => {
      if (member.id === parseInt(selectedMember)) {
        return { ...member, plan: newPlan };
      }
      return member;
    });

    setMembers(updatedMembers);
    setMessage('Subscription plan updated successfully!');
    
    // Reset form
    setSelectedMember('');
    setNewPlan('Monthly');
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page">
      <h1>Subscription Management</h1>
      
      {/* Available Plans */}
      <div className="grid">
        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(52, 152, 219, 0.1) 0%, rgba(41, 128, 185, 0.1) 100%)', border: '2px solid rgba(52, 152, 219, 0.2)' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#3498db', fontSize: '1.8rem' }}>📅 Monthly Plan</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#2980b9', margin: '1rem 0' }}>
              ₹5000
            </div>
            <p style={{ fontSize: '1.1rem', color: '#34495e', marginBottom: '1.5rem' }}>Perfect for regular commuters</p>
          </div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(52, 152, 219, 0.1)' }}>✓ Unlimited rides for 30 days</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(52, 152, 219, 0.1)' }}>✓ All routes included</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Priority booking</li>
          </ul>
        </div>
        
        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(46, 204, 113, 0.1) 0%, rgba(39, 174, 96, 0.1) 100%)', border: '2px solid rgba(46, 204, 113, 0.2)' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#2ecc71', fontSize: '1.8rem' }}>🏆 Yearly Plan</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#27ae60', margin: '1rem 0' }}>
              ₹50000
            </div>
            <p style={{ fontSize: '1.1rem', color: '#34495e', marginBottom: '1.5rem' }}>Best value for long-term users</p>
          </div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(46, 204, 113, 0.1)' }}>✓ Unlimited rides for 365 days</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(46, 204, 113, 0.1)' }}>✓ All routes included</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(46, 204, 113, 0.1)' }}>✓ Priority booking</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Extended support</li>
          </ul>
        </div>
      </div>

      {/* Update Plan Form */}
      <h2>Update Member Plan</h2>
      <form className="form" onSubmit={handleUpdatePlan}>
        <div className="form-group">
          <label>Select Member:</label>
          <select
            value={selectedMember}
            onChange={(e) => setSelectedMember(e.target.value)}
          >
            <option value="">Choose a member...</option>
            {members.map(member => (
              <option key={member.id} value={member.id}>
                {member.name} (Current: {member.plan})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>New Plan:</label>
          <select
            value={newPlan}
            onChange={(e) => setNewPlan(e.target.value)}
          >
            <option value="Monthly">Monthly - ₹5000</option>
            <option value="Yearly">Yearly - ₹50000</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Update Plan
        </button>
      </form>

      {/* Success/Error Message */}
      {message && (
        <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
          {message}
        </div>
      )}

      {/* Current Subscriptions */}
      <h2>Current Subscriptions</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Member Name</th>
            <th>Current Plan</th>
            <th>Plan Cost</th>
          </tr>
        </thead>
        <tbody>
          {members.map(member => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.plan}</td>
              <td>₹{member.plan === 'Monthly' ? '5000' : '50000'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Subscriptions;