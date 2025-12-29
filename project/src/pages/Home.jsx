import React from 'react';

function Home() {
  return (
    <div className="page">
      <h1>🚌 Shuttle Club System</h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#64748b', marginBottom: '3rem', fontWeight: '500' }}>
        Simple and efficient transportation management for your college shuttle service
      </p>
      
      <div className="grid">
        <div className="card">
          <h3>👥 Members Management</h3>
          <p>Easily register new members and manage their profiles. Keep track of subscriptions, contact details, and membership status in one organized place.</p>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#eff6ff', borderRadius: '8px', fontSize: '0.9rem', color: '#1d4ed8', fontWeight: '500', border: '1px solid #dbeafe' }}>
            ✨ Simple member registration and tracking
          </div>
        </div>
        
        <div className="card">
          <h3>🚐 Shuttle Booking</h3>
          <p>Book shuttle rides with ease. Choose from available routes, select your preferred time slots, and manage your travel schedule efficiently.</p>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f0fdf4', borderRadius: '8px', fontSize: '0.9rem', color: '#166534', fontWeight: '500', border: '1px solid #dcfce7' }}>
            🎯 Easy booking with real-time availability
          </div>
        </div>
        
        <div className="card">
          <h3>💳 Payment Tracking</h3>
          <p>Monitor payment status and manage subscription fees. Track paid and pending payments with clear status indicators and detailed records.</p>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#fefce8', borderRadius: '8px', fontSize: '0.9rem', color: '#a16207', fontWeight: '500', border: '1px solid #fef3c7' }}>
            📈 Clear financial overview and tracking
          </div>
        </div>
        
        <div className="card">
          <h3>⭐ Feedback System</h3>
          <p>Collect valuable feedback from members to improve service quality. Simple rating system with comments to help enhance the shuttle experience.</p>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#fdf2f8', borderRadius: '8px', fontSize: '0.9rem', color: '#be185d', fontWeight: '500', border: '1px solid #fce7f3' }}>
            🌟 5-star rating system with member reviews
          </div>
        </div>
      </div>
      
      
    </div>
  );
}

export default Home;