import React, { useState } from 'react';

function BookShuttle({ members, bookings, setBookings }) {
  // Form state
  const [formData, setFormData] = useState({
    memberName: '',
    date: '',
    time: '',
    route: 'Campus to Mall'
  });
  
  const [message, setMessage] = useState('');

  // Available routes
  const routes = [
    'POLLACHI to SKCET',
    'SINGANALLUR to SKCET',
    'GANDHIPURAM to SKCET',
    'SULUR to SKCET ',  
    'PALLADAM to SKCET',
    'THUDIYALUR to SKCET'
  ];

  // Available time slots
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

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
    if (!formData.memberName || !formData.date || !formData.time) {
      setMessage('Please fill all fields');
      return;
    }

    // Check if member exists
    const memberExists = members.some(member => member.name === formData.memberName);
    if (!memberExists) {
      setMessage('Member not found. Please check the name.');
      return;
    }

    // Create new booking
    const newBooking = {
      id: bookings.length + 1,
      memberName: formData.memberName,
      date: formData.date,
      time: formData.time,
      route: formData.route
    };

    // Add to bookings list
    setBookings([...bookings, newBooking]);
    
    // Show success message
    setMessage('Shuttle booked successfully!');
    
   
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page">
      <h1>Book Shuttle</h1>
      
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Member Name:</label>
          <select
            name="memberName"
            value={formData.memberName}
            onChange={handleChange}
          >
            <option value="">Select a member...</option>
            {members.map(member => (
              <option key={member.id} value={member.name}>
                {member.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]} // Today or later
          />
        </div>

        <div className="form-group">
          <label>Time:</label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
          >
            <option value="">Select time...</option>
            {timeSlots.map(time => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Route:</label>
          <select
            name="route"
            value={formData.route}
            onChange={handleChange}
          >
            {routes.map(route => (
              <option key={route} value={route}>
                {route}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-success">
          Book Shuttle
        </button>
      </form>

      {/* Success/Error Message */}
      {message && (
        <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
          {message}
        </div>
      )}

      {/* Current Bookings */}
      <h2>Current Bookings</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Member Name</th>
            <th>Date</th>
            <th>Time</th>
            <th>Route</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.memberName}</td>
              <td>{booking.date}</td>
              <td>{booking.time}</td>
              <td>{booking.route}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookShuttle;