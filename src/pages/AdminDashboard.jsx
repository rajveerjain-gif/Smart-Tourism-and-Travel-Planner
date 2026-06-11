import React from 'react';
import { useTravel } from '../context/TravelContext';

export const AdminDashboard = () => {
  const { userProfile } = useTravel();

  const isAuthorized = userProfile && userProfile.role === 'VIP_EXPLORER' && userProfile.isAuthenticated;

  if (!isAuthorized) {
    return (
      <div style={{ padding: '30px', backgroundColor: '#fffaf0', border: '1px solid #feebc8', borderRadius: '6px', textAlign: 'center', color: '#c05621' }}>
        <h4>Access Clearance Matrix Denied</h4>
        <p style={{ margin: 0 }}>You lack the security token permissions required to join the Indian VIP Lounge cluster console.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Protected VIP Explorer Console (Layer-7 Authentication Validated)</h2>
      <div style={{ padding: '15px', backgroundColor: '#edf2f7', borderRadius: '6px', marginBottom: '20px', color: '#2d3748' }}>
        <p style={{ margin: '0 0 5px 0' }}><strong>Active Session Token Identity:</strong> {userProfile.name}</p>
        <span style={{ fontSize: '11px', backgroundColor: '#c6f6d5', color: '#22543d', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
          Clearance Tier: {userProfile.role}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
        <div style={{ padding: '15px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', color: '#2d3748' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#2c5282' }}>Direct API</h4>
          <small style={{ color: '#718096' }}>IRCTC Server Sync Pipeline</small>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', color: '#2d3748' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#2c5282' }}>24/7 Concierge</h4>
          <small style={{ color: '#718096' }}>Indian Airport Lounge Clearances</small>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', color: '#2d3748' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#2c5282' }}>Hardware Secure</h4>
          <small style={{ color: '#718096' }}>State Validation Frameworks</small>
        </div>
      </div>
    </div>
  );
};