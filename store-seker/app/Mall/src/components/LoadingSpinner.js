import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', minHeight: '200px' }}>
      <div className="spinner"></div>
      <p style={{ marginTop: 16, color: '#7f8c8d', fontSize: 14 }}>{message}</p>
    </div>
  );
};

export default LoadingSpinner;
