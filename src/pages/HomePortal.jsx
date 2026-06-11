import React from 'react';

export const HomePortal = ({ setView }) => {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '40px', marginBottom: '15px' }}>Smart Indian Tourism Route Matrix</h1>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#718096' }}>
        Architect hyper-optimized itineraries mapping domestic flight logistics and destination exploration structures across key Indian cultural circuits.
      </p>
      <button 
        onClick={() => setView('catalog')}
        style={{ marginTop: '20px', backgroundColor: '#dd6b20', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Boot Exploration Engine
      </button>
    </div>
  );
};