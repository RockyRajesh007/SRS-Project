import React, { useState } from 'react';

function Payments({ payments, setPayments }) {
  const [message, setMessage] = useState('');
  
  // New payment form state
  const [paymentForm, setPaymentForm] = useState({
    memberName: '',
    amount: '',
    paymentMethod: 'Credit Card',
    description: ''
  });
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  // Handle payment status update
  const handleUpdateStatus = (paymentId, newStatus) => {
    const updatedPayments = payments.map(payment => {
      if (payment.id === paymentId) {
        return { ...payment, status: newStatus };
      }
      return payment;
    });

    setPayments(updatedPayments);
    setMessage(`Payment status updated to ${newStatus}!`);
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };
  
  // Handle new payment form input
  const handlePaymentFormChange = (e) => {
    setPaymentForm({
      ...paymentForm,
      [e.target.name]: e.target.value
    });
  };
  
  // Handle new payment submission
  const handleAddPayment = (e) => {
    e.preventDefault();
    
    // Validation
    if (!paymentForm.memberName || !paymentForm.amount) {
      setMessage('Please fill all required fields');
      return;
    }
    
    // Create new payment
    const newPayment = {
      id: payments.length + 1,
      memberName: paymentForm.memberName,
      amount: parseInt(paymentForm.amount),
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      method: paymentForm.paymentMethod,
      description: paymentForm.description || 'Subscription Payment'
    };
    
    setPayments([...payments, newPayment]);
    setMessage('Payment added successfully!');
    
    // Reset form
    setPaymentForm({
      memberName: '',
      amount: '',
      paymentMethod: 'Credit Card',
      description: ''
    });
    setShowPaymentForm(false);
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };
  
  // Process payment (simulate payment processing)
  const handleProcessPayment = (paymentId) => {
    const payment = payments.find(p => p.id === paymentId);
    if (payment && payment.status === 'Pending') {
      // Simulate processing time
      setMessage('Processing payment...');
      
      setTimeout(() => {
        handleUpdateStatus(paymentId, 'Paid');
        setMessage('Payment processed successfully!');
      }, 2000);
    }
  };

  // Calculate totals
  const totalPaid = payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);
    
  const totalPending = payments
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="page">
      <h1>Payment Management</h1>
      
      {/* Payment Summary */}
      <div className="grid">
        <div className="card">
          <h3>Total Paid</h3>
          <p style={{ fontSize: '2rem', color: '#10b981', fontWeight: 'bold' }}>
            ₹{totalPaid}
          </p>
        </div>
        
        <div className="card">
          <h3>Total Pending</h3>
          <p style={{ fontSize: '2rem', color: '#f59e0b', fontWeight: 'bold' }}>
            ₹{totalPending}
          </p>
        </div>
        
        <div className="card">
          <h3>Total Payments</h3>
          <p style={{ fontSize: '2rem', color: '#3b82f6', fontWeight: 'bold' }}>
            {payments.length}
          </p>
        </div>
      </div>

      {/* Add Payment Button */}
      <div style={{ margin: '2rem 0' }}>
        <button 
          className="btn btn-success"
          onClick={() => setShowPaymentForm(!showPaymentForm)}
        >
          {showPaymentForm ? 'Cancel' : 'Add New Payment'}
        </button>
      </div>
      
      {/* New Payment Form */}
      {showPaymentForm && (
        <div className="form">
          <h3>Add New Payment</h3>
          <form onSubmit={handleAddPayment}>
            <div className="form-group">
              <label>Member Name *</label>
              <input
                type="text"
                name="memberName"
                value={paymentForm.memberName}
                onChange={handlePaymentFormChange}
                placeholder="Enter member name"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Amount *</label>
              <input
                type="number"
                name="amount"
                value={paymentForm.amount}
                onChange={handlePaymentFormChange}
                placeholder="Enter amount in ₹"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Payment Method</label>
              <select
                name="paymentMethod"
                value={paymentForm.paymentMethod}
                onChange={handlePaymentFormChange}
              >
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="UPI">UPI</option>
                <option value="Net Banking">Net Banking</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                name="description"
                value={paymentForm.description}
                onChange={handlePaymentFormChange}
                placeholder="Payment description (optional)"
              />
            </div>
            
            <button type="submit" className="btn btn-success">
              Add Payment
            </button>
          </form>
        </div>
      )}

      {/* Success Message */}
      {message && (
        <div className={`message ${message.includes('successfully') || message.includes('updated') ? 'message-success' : 'message-error'}`}>
          {message}
        </div>
      )}

      {/* Payments Table */}
      <h2>Payment Records</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Member Name</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(payment => (
            <tr key={payment.id}>
              <td>#{payment.id}</td>
              <td>{payment.memberName}</td>
              <td>₹{payment.amount}</td>
              <td>{payment.method || 'N/A'}</td>
              <td>{payment.date}</td>
              <td>
                <span className={`status ${payment.status === 'Paid' ? 'status-paid' : 'status-pending'}`}>
                  {payment.status}
                </span>
              </td>
              <td>
                {payment.status === 'Pending' && (
                  <>
                    <button
                      className="btn btn-success"
                      onClick={() => handleProcessPayment(payment.id)}
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', marginRight: '0.5rem' }}
                    >
                      Process Payment
                    </button>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleUpdateStatus(payment.id, 'Paid')}
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                    >
                      Mark as Paid
                    </button>
                  </>
                )}
                {payment.status === 'Paid' && (
                  <button
                    className="btn btn-danger"
                    onClick={() => handleUpdateStatus(payment.id, 'Pending')}
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                  >
                    Mark as Pending
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Show message if no payments */}
      {payments.length === 0 && (
        <div className="message message-error">
          No payment records found. Add a new payment to get started.
        </div>
      )}
      
      {/* Payment Methods Info */}
      <div style={{ marginTop: '3rem', padding: '2rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <h3>Accepted Payment Methods</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <h4 style={{ color: '#3b82f6' }}>💳 Cards</h4>
            <p>Credit Card, Debit Card</p>
          </div>
          <div>
            <h4 style={{ color: '#10b981' }}>📱 Digital</h4>
            <p>UPI, Net Banking</p>
          </div>
          <div>
            <h4 style={{ color: '#f59e0b' }}>💵 Cash</h4>
            <p>In-person payments</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payments;