import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Import pages
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import MembersList from './pages/MembersList.jsx';
import AddMember from './pages/AddMember.jsx';
import Subscriptions from './pages/Subscriptions.jsx';
import BookShuttle from './pages/BookShuttle.jsx';
import Payments from './pages/Payments.jsx';
import Feedback from './pages/Feedback.jsx';

function App() {
  // Authentication state
  const [user, setUser] = useState(null);
  
  // Shared state for all data
  const [members, setMembers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  // Handle login
  const handleLogin = (userData) => {
    setUser(userData);
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
  };

  // If not authenticated, show login page
  if (!user || !user.isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="app">
        {/* Navigation Bar */}
        <nav className="navbar">
          <h2>Shuttle Club System</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
              {user.role === 'user' && '👤'} 
              {user.role === 'driver' && '🚗'} 
              {user.role === 'admin' && '👨‍💼'} 
              {user.role.toUpperCase()} - {user.username}
            </span>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              {(user.role === 'admin' || user.role === 'user') && (
                <>
                  <li><Link to="/members">Members</Link></li>
                  <li><Link to="/add-member">Add Member</Link></li>
                  <li><Link to="/subscriptions">Subscriptions</Link></li>
                </>
              )}
              <li><Link to="/book-shuttle">Book Shuttle</Link></li>
              {(user.role === 'admin' || user.role === 'user') && (
                <>
                  <li><Link to="/payments">Payments</Link></li>
                  <li><Link to="/feedback">Feedback</Link></li>
                </>
              )}
              <li>
                <button 
                  onClick={handleLogout}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: 'none',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home userRole={user.role} />} />
            {(user.role === 'admin' || user.role === 'user') && (
              <>
                <Route path="/members" element={<MembersList members={members} />} />
                <Route path="/add-member" element={<AddMember members={members} setMembers={setMembers} />} />
                <Route path="/subscriptions" element={<Subscriptions members={members} setMembers={setMembers} />} />
              </>
            )}
            <Route path="/book-shuttle" element={<BookShuttle members={members} bookings={bookings} setBookings={setBookings} userRole={user.role} />} />
            {(user.role === 'admin' || user.role === 'user') && (
              <>
                <Route path="/payments" element={<Payments payments={payments} setPayments={setPayments} />} />
                <Route path="/feedback" element={<Feedback feedbacks={feedbacks} setFeedbacks={setFeedbacks} />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;