import React from 'react';
import { useTravel } from '../context/TravelContext';
import { QuickBookingForm } from '../components/QuickBookingForm';

export const ItineraryConsole = () => {
  const { itinerary, removeFromItinerary, baseTripCost, gstTaxSurcharge, aggregateTotalCost } = useTravel();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
      <div>
        <h3>Your Planned Route Manifest</h3>
        {itinerary.length === 0 ? (
          <div style={{ padding: '40px', backgroundColor: '#edf2f7', color: '#4a5568', textAlign: 'center', borderRadius: '6px' }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>No routes mapped in active memory logs. Head over to the Explore Hub.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {itinerary.map(item => (
              <div key={item.id} style={{ padding: '15px', backgroundColor: '#fff', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#2d3748' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{item.avatar}</span>
                  <div>
                    <h5 style={{ margin: 0, fontSize: '15px' }}>{item.title}</h5>
                    <small style={{ color: '#718096' }}>Cluster: {item.region}</small>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                  <button onClick={() => removeFromItinerary(item.id)} style={{ background: 'transparent', border: 'none', color: '#e53e3e', cursor: 'pointer', fontWeight: 'bold' }}>Evict ✖️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3>Financial Breakdown</h3>
        <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#2d3748', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
            <span>Base Circuit Fare:</span>
            <span>₹{baseTripCost}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
            <span>Statutory Central GST (18%):</span>
            <span>₹{gstTaxSurcharge}</span>
          </div>
          <hr style={{ border: 0, borderTop: '1px solid #edf2f7' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '16px', color: '#2b6cb0' }}>
            <span>Aggregate Total:</span>
            <span>₹{aggregateTotalCost}</span>
          </div>
        </div>

        {itinerary.length > 0 && <QuickBookingForm />}
      </div>
    </div>
  );
};