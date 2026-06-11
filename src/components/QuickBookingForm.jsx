import React, { useState, useRef } from 'react';
import { useTravel } from '../context/TravelContext';

export const QuickBookingForm = () => {
  const { aggregateTotalCost, wipeItinerary, isDarkMode } = useTravel();
  
  const [inputs, setInputs] = useState({ primaryPassenger: '', contactPhone: '', travelDate: '' });
  const [errors, setErrors] = useState({});
  const [isBooked, setIsBooked] = useState(false);

  const advisoryCheckRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const validateForm = () => {
    let localErrors = {};
    if (!inputs.primaryPassenger.trim()) localErrors.primaryPassenger = "Lead traveler nomination signature required.";
    if (!inputs.contactPhone.match(/^\d{10}$/)) localErrors.contactPhone = "Provide an active 10-digit Indian routing connection number.";
    if (!inputs.travelDate) localErrors.travelDate = "Target journey deployment matrix date required.";
    
    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const onProcessBooking = (e) => {
    e.preventDefault();
    const isFormValid = validateForm();
    const isAdvisoryAccepted = advisoryCheckRef.current.checked;

    if (isFormValid && isAdvisoryAccepted) {
      setIsBooked(true);
      setTimeout(() => {
        wipeItinerary();
      }, 4000);
    } else if (!isAdvisoryAccepted) {
      setErrors(prev => ({ ...prev, advisory: "Must verify safety clearance advisory metrics to proceed." }));
    }
  };

  if (isBooked) {
    return (
      <div style={{ backgroundColor: '#c6f6d5', color: '#22543d', padding: '20px', borderRadius: '8px', border: '1px solid #38a169', textAlign: 'center' }}>
        <h4>🇮🇳 Booking Matrix Provisioned!</h4>
        <p style={{ fontSize: '13px', margin: 0 }}>Your IRCTC/Flight charter reservation pipelines are synced. Fetching secure confirmation ticket manifests shorty...</p>
      </div>
    );
  }

  return (
    <form onSubmit={onProcessBooking} style={{ backgroundColor: isDarkMode ? '#2d3748' : '#f7fafc', padding: '20px', borderRadius: '8px', border: isDarkMode ? '1px solid #4a5568' : '1px solid #e2e8f0' }}>
      <h3 style={{ marginTop: 0, borderBottom: '1px solid #cbd5e0', paddingBottom: '8px' }}>Instant Indian Transport Route Reservation</h3>
      
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Lead Passenger Full Name</label>
        <input type="text" name="primaryPassenger" value={inputs.primaryPassenger} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
        {errors.primaryPassenger && <small style={{ color: '#e53e3e' }}>{errors.primaryPassenger}</small>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Indian Contact Number (+91)</label>
        <input type="text" name="contactPhone" value={inputs.contactPhone} onChange={handleInputChange} placeholder="Enter 10 digit number" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
        {errors.contactPhone && <small style={{ color: '#e53e3e' }}>{errors.contactPhone}</small>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Target Dispatch Date</label>
        <input type="date" name="travelDate" value={inputs.travelDate} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
        {errors.travelDate && <small style={{ color: '#e53e3e' }}>{errors.travelDate}</small>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
          <input type="checkbox" ref={advisoryCheckRef} style={{ marginTop: '3px' }} />
          <span style={{ fontSize: '12px', color: isDarkMode ? '#cbd5e0' : '#4a5568' }}>I affirm adherence to regional high-altitude and coastal safety regulations.</span>
        </label>
        {errors.advisory && <small style={{ display: 'block', color: '#e53e3e' }}>{errors.advisory}</small>}
      </div>

      <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#d69e2e', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
        Confirm Booking Total (₹{aggregateTotalCost})
      </button>
    </form>
  );
};