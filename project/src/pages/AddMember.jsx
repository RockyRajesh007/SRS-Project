import React, { useState } from 'react';

function AddMember({ members, setMembers }) {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Monthly'
  });
  
  const [message, setMessage] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.phone) {
      setMessage('Please fill all fields');
      return;
    }

    // Create new member
    const newMember = {
      id: members.length + 1, // Simple ID generation
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      plan: formData.plan
    };

    // Add to members list
    setMembers([...members, newMember]);
    
    // Show success message
    setMessage('Member added successfully!');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      plan: 'Monthly'
    });
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page">
      <h1>Add New Member</h1>
      
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label>Subscription Plan:</label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
          >
            <option value="Monthly">Monthly - ₹5000</option>
            <option value="Yearly">Yearly - ₹50000</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success">
          Add Member
        </button>
      </form>

      {/* Success/Error Message */}
      {message && (
        <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default AddMember;