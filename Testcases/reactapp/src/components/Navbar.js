import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav style={{
      background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.95) 0%, rgba(78, 205, 196, 0.95) 100%)',
      backdropFilter: 'blur(15px)',
      padding: '16px 0',
      boxShadow: '0 4px 32px rgba(255, 107, 107, 0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      border: '2px solid rgba(255, 255, 255, 0.2)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          fontSize: '26px',
          fontWeight: '800',
          color: 'white',
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
        }}>
          📊 Subcription Manager
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link 
            to="/" 
            className={`btn Rs.{location.pathname === '/' ? 'btn' : 'btn-secondary'}`}
            style={{ textDecoration: 'none' }}
          >
            Subscription List
          </Link>
          <Link 
            to="/add-subscription" 
            className={`btn Rs.{location.pathname === '/add-subscription' ? 'btn' : 'btn-secondary'}`}
            style={{ textDecoration: 'none' }}
          >
            Add Subscription
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;