import React, { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an isolated UI crash:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '30px',
          margin: '20px auto',
          maxWidth: '550px',
          backgroundColor: '#fff5f5',
          border: '2px dashed #f56565',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#c53030', marginTop: 0 }}>🇮🇳 Circuit Protection Triggered</h3>
          <p style={{ color: '#9b2c2c', fontSize: '14px' }}>
            An isolated component tree threw a runtime exception. The dynamic sandbox isolated this failure path to protect your primary itinerary planning metrics.
          </p>
          <button 
            onClick={() => window.location.reload()}
            style={{ backgroundColor: '#e53e3e', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Reset Engine Terminal
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}