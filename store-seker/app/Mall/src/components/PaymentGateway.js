import React, { useState } from 'react';

const PaymentGateway = ({ amount, cartItems, onSuccess, onCancel }) => {
  const [step, setStep] = useState('method');
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [processStatus, setProcessStatus] = useState(null);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', color: '#3498db' },
    { id: 'paypal', name: 'PayPal', icon: '🅿️', color: '#003087' },
    { id: 'wallet', name: 'Digital Wallet', icon: '📱', color: '#27ae60' },
    { id: 'bank', name: 'Bank Transfer', icon: '🏦', color: '#8e44ad' }
  ];

  const handlePayment = async () => {
    setProcessing(true);
    setProcessStatus('processing');
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Random success/failure (90% success rate)
    const isSuccess = Math.random() > 0.1;
    
    if (isSuccess) {
      setProcessStatus('success');
      setTimeout(() => {
        onSuccess({
          method: selectedMethod,
          amount: amount,
          transactionId: `TXN-${Date.now()}`,
          timestamp: new Date().toLocaleString()
        });
      }, 2000);
    } else {
      setProcessStatus('failed');
      setTimeout(() => {
        setProcessing(false);
        setProcessStatus(null);
      }, 2000);
    }
  };

  return (
    <div className="payment-gateway">
      {step === 'method' && (
        <div className="fade-in">
          <h3 style={{ color: '#1a472a', marginTop: 0 }}>💳 Select Payment Method</h3>
          <div style={{ display: 'grid', gap: 12 }}>
            {paymentMethods.map(method => (
              <div
                key={method.id}
                className={`payment-method ${selectedMethod === method.id ? 'active' : ''}`}
                onClick={() => setSelectedMethod(method.id)}
                style={{
                  padding: 16,
                  border: selectedMethod === method.id ? '2px solid var(--accent)' : '1px solid var(--border)',
                  borderRadius: 8,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: selectedMethod === method.id ? 'rgba(232, 185, 35, 0.1)' : 'white',
                  transition: 'all 0.3s ease'
                }}
              >
                <span style={{ fontSize: 24 }}>{method.icon}</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: '#1a472a' }}>{method.name}</p>
                  <p className="small" style={{ margin: '2px 0 0 0' }}>Fast & Secure</p>
                </div>
                {selectedMethod === method.id && (
                  <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', background: method.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12 }}>✓</div>
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            <button className="ghost" onClick={onCancel}>Cancel</button>
            <button
              className="primary"
              onClick={() => setStep('confirm')}
              disabled={!selectedMethod}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 'confirm' && (
        <div className="fade-in">
          <h3 style={{ color: '#1a472a', marginTop: 0 }}>✓ Confirm Payment</h3>
          
          <div className="info-box">
            <p className="small" style={{ margin: '0 0 4px 0' }}>Payment Method:</p>
            <p style={{ margin: 0, fontWeight: 600 }}>
              {paymentMethods.find(m => m.id === selectedMethod)?.name}
            </p>
          </div>

          <div className="info-box">
            <p className="small" style={{ margin: '0 0 4px 0' }}>Items ({cartItems.length}):</p>
            <div style={{ display: 'grid', gap: 6, maxHeight: 150, overflowY: 'auto' }}>
              {cartItems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span>{item.name}</span>
                  <span style={{ fontWeight: 600 }}>x{item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#f8f9fa', padding: 12, borderRadius: 8, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700 }}>
              <span>Amount:</span>
              <span style={{ color: '#e8b923' }}>₹{amount.toFixed(2)}</span>
            </div>
          </div>

          {processStatus === 'processing' && (
            <div style={{ textAlign: 'center', padding: 20 }}>
              <div className="spinner" style={{ margin: '0 auto 12px' }}></div>
              <p style={{ color: '#7f8c8d', margin: 0 }}>Processing Payment...</p>
            </div>
          )}

          {processStatus === 'success' && (
            <div style={{ textAlign: 'center', padding: 20, background: '#d5f4e6', borderRadius: 8, marginBottom: 16 }}>
              <p style={{ fontSize: 32, margin: '0 0 8px 0' }}>✓</p>
              <p style={{ color: '#27ae60', fontWeight: 600, margin: 0 }}>Payment Successful!</p>
            </div>
          )}

          {processStatus === 'failed' && (
            <div style={{ textAlign: 'center', padding: 20, background: '#fde0e0', borderRadius: 8, marginBottom: 16 }}>
              <p style={{ fontSize: 32, margin: '0 0 8px 0' }}>✕</p>
              <p style={{ color: '#e74c3c', fontWeight: 600, margin: 0 }}>Payment Failed. Please try again.</p>
            </div>
          )}

          {!processing && processStatus !== 'success' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <button className="ghost" onClick={() => setStep('method')} disabled={processing}>Back</button>
              <button className="primary" onClick={handlePayment} disabled={processing}>
                💳 Pay ₹{amount.toFixed(2)}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentGateway;
