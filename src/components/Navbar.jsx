import React from 'react';
import { useTravel } from '../context/TravelContext';

export const Navbar = ({ currentView, setView }) => {
  const { totalSelectedPlaces, aggregateTotalCost, isDarkMode, toggleTheme, userProfile } = useTravel();

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 40px',
    backgroundColor: isDarkMode ? '#1a202c' : '#2c5282',
    color: '#fff',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'all 0.3s'
  };

  const navLinkStyle = (target) => ({
    color: currentView === target ? '#f6ad55' : '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    borderBottom: currentView === target ? '3px solid #f6ad55' : 'none',
    paddingBottom: '4px',
    fontSize: '15px'
  });

  return (
    <header style={headerStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => setView('home')}>
        <span style={{ fontSize: '26px' }}>👁️‍🗨️</span>
        <h2 style={{ margin: 0, fontSize: '20px', letterSpacing: '1px', color: '#f6ad55' }}>BHARATYATRA</h2>
      </div>

      <nav style={{ display: 'flex', gap: '25px' }}>
        <span onClick={() => setView('home')} style={navLinkStyle('home')}>Home</span>
        <span onClick={() => setView('catalog')} style={navLinkStyle('catalog')}>Explore Hub</span>
        <span onClick={() => setView('itinerary')} style={navLinkStyle('itinerary')}>My Itinerary</span>
        <span onClick={() => setView('admin')} style={navLinkStyle('admin')}>VIP Lounge</span>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button onClick={toggleTheme} style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>
          {isDarkMode ? '☀️ Light UI' : '🌙 Dark UI'}
        </button>
        <small style={{ color: '#cbd5e0' }}>Namaste, {userProfile.name}</small>
        
        <div onClick={() => setView('itinerary')} style={{ backgroundColor: '#2d3748', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', border: '1px solid #4a5568' }}>
          <span>🚩</span>
          <span style={{ color: '#f6ad55', fontWeight: 'bold', fontSize: '13px' }}>{totalSelectedPlaces} Places</span>
          <span style={{ fontSize: '12px', color: '#cbd5e0' }}>(₹{aggregateTotalCost})</span>
        </div>
      </div>
    </header>
  );
};