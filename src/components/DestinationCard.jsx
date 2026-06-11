import React from 'react';

export const DestinationCard = ({ place, onAddTrigger, isSelected }) => {
  return (
    <div style={{ 
      border: '1px solid #e2e8f0', 
      borderRadius: '12px', 
      padding: '16px', 
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <img 
        src={place.avatar} 
        alt={place.title} 
        style={{ 
          width: '100%', 
          height: '200px', 
          objectFit: 'cover', 
          borderRadius: '8px' 
        }} 
      />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h3 style={{ margin: '0', fontSize: '18px', color: '#2d3748' }}>{place.title}</h3>
        <span style={{ fontSize: '14px', color: '#718096' }}>{place.region}</span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
          <span style={{ fontWeight: 'bold', color: '#2b6cb0' }}>₹{place.price.toLocaleString()}</span>
          <span style={{ fontSize: '14px', color: '#ecc94b' }}>★ {place.rating}</span>
        </div>
      </div>

      <button 
        onClick={() => onAddTrigger(place)}
        style={{
          marginTop: 'auto',
          padding: '10px',
          borderRadius: '6px',
          border: 'none',
          backgroundColor: isSelected ? '#4a5568' : '#2b6cb0',
          color: '#fff',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        {isSelected ? 'Added to Itinerary' : 'Add to Itinerary'}
      </button>
    </div>
  );
};