import React, { useState } from 'react';

function Feedback({ feedbacks, setFeedbacks }) {
  // Form state
  const [formData, setFormData] = useState({
    memberName: '',
    rating: 5,
    comment: ''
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
    if (!formData.memberName || !formData.comment) {
      setMessage('Please fill all fields');
      return;
    }

    // Create new feedback
    const newFeedback = {
      id: feedbacks.length + 1,
      memberName: formData.memberName,
      rating: parseInt(formData.rating),
      comment: formData.comment
    };

    // Add to feedbacks list
    setFeedbacks([...feedbacks, newFeedback]);
    
    // Show success message
    setMessage('Feedback submitted successfully!');
    
    // Reset form
    setFormData({
      memberName: '',
      rating: 5,
      comment: ''
    });
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  // Calculate average rating
  const averageRating = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  // Render stars for rating
  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="page">
      <h1>Feedback System</h1>
      
      {/* Feedback Summary */}
      <div className="grid">
        <div className="card">
          <h3>Average Rating</h3>
          <p style={{ fontSize: '2rem', color: '#f39c12', fontWeight: 'bold' }}>
            {averageRating} / 5
          </p>
          <p>{renderStars(Math.round(averageRating))}</p>
        </div>
        
        <div className="card">
          <h3>Total Feedback</h3>
          <p style={{ fontSize: '2rem', color: '#3498db', fontWeight: 'bold' }}>
            {feedbacks.length}
          </p>
        </div>
      </div>

      {/* Feedback Form */}
      <h2>Submit Feedback</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name:</label>
          <input
            type="text"
            name="memberName"
            value={formData.memberName}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label>Rating:</label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value={5}>5 - Excellent</option>
            <option value={4}>4 - Good</option>
            <option value={3}>3 - Average</option>
            <option value={2}>2 - Poor</option>
            <option value={1}>1 - Very Poor</option>
          </select>
        </div>

        <div className="form-group">
          <label>Comment:</label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Share your feedback..."
            rows="4"
          />
        </div>

        <button type="submit" className="btn btn-success">
          Submit Feedback
        </button>
      </form>

      {/* Success/Error Message */}
      {message && (
        <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
          {message}
        </div>
      )}

      {/* Existing Feedback */}
      <h2>All Feedback</h2>
      {feedbacks.length > 0 ? (
        <div>
          {feedbacks.map(feedback => (
            <div key={feedback.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4>{feedback.memberName}</h4>
                <div>
                  <span style={{ color: '#f39c12', fontSize: '1.2rem' }}>
                    {renderStars(feedback.rating)}
                  </span>
                  <span style={{ marginLeft: '0.5rem', color: '#666' }}>
                    ({feedback.rating}/5)
                  </span>
                </div>
              </div>
              <p>{feedback.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="message message-error">
          No feedback yet. Be the first to share your experience!
        </div>
      )}
    </div>
  );
}

export default Feedback;