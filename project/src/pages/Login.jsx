import React, { useState } from 'react';

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'user'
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
    if (!formData.username || !formData.password) {
      setMessage('Please fill all fields');
      return;
    }

    // Simple authentication (in real app, this would be API call)
    if (formData.username && formData.password) {
      onLogin({
        username: formData.username,
        role: formData.role,
        isAuthenticated: true
      });
      setMessage('Login successful!');
    } else {
      setMessage('Invalid credentials');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="page" style={{ maxWidth: '500px', width: '100%' }}>
        <h1>🚌 Shuttle Club Login</h1>
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-group">
            <label>Role:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">👤 User</option>
              <option value="driver">🚗 Driver</option>
              <option value="admin">👨💼 Admin</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Login
          </button>
        </form>

        {/* Success/Error Message */}
        {message && (
          <div className={`message ${message.includes('successful') ? 'message-success' : 'message-error'}`}>
            {message}
          </div>
        )}

        {/* Role Information */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Role Access:</h3>
          <div style={{ fontSize: '0.9rem', color: '#636e72' }}>
            <p><strong>👤 User:</strong> Book shuttles, view bookings, manage profile</p>
            <p><strong>🚗 Driver:</strong> View routes, manage trips, update status</p>
            <p><strong>👨💼 Admin:</strong> Full access to all features and management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;