import React, { useState } from 'react';

const Checkout = ({ cartItems, onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentStatus, setPaymentStatus] = useState({ success: false, error: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipcode: ''
  });

  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
    return sum + (price * item.quantity);
  }, 0);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    setProcessing(true);
    setPaymentStatus({ success: false, error: '' });

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 90% success rate
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      setPaymentStatus({ success: true, error: '' });
      setTimeout(() => {
        onComplete({
          ...formData,
          paymentMethod,
          transactionId: `TXN-${Date.now()}`,
          items: cartItems,
          total: total,
          date: new Date().toLocaleString(),
          orderId: `ORD-${Date.now()}`
        });
      }, 1500);
    } else {
      setPaymentStatus({ success: false, error: 'Payment declined. Please try another method.' });
    }

    setProcessing(false);
  };

  return (
    <div className="checkout-modal fade-in" style={{ padding: '40px' }}>
      <div className="checkout-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <button className="btn-ghost" onClick={onBack} style={{ marginBottom: '30px', fontSize: '1.1rem' }}>
          ← Return to Cart
        </button>

        <h1 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: 900 }}>Checkout</h1>

        {/* Step Indicator */}
        <div className="steps">
          {[
            { num: 1, label: 'Shipping', icon: '📦' },
            { num: 2, label: 'Payment', icon: '💳' },
            { num: 3, label: 'Review', icon: '✓' }
          ].map(s => (
            <div key={s.num} className={`step ${step >= s.num ? 'active' : ''}`}>
              <div className="step-num">{s.icon}</div>
              <p>{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: '40px' }}>
          {step === 1 && (
            <div className="fade-in">
              <h2 style={{ marginBottom: '30px' }}>Shipping Address</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
                  <input
                    className="modern-input"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
                  <input
                    className="modern-input"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Phone Number</label>
                  <input
                    className="modern-input"
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Street Address</label>
                  <input
                    className="modern-input"
                    type="text"
                    name="address"
                    placeholder="123 Shopping Ave"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>City</label>
                  <input
                    className="modern-input"
                    type="text"
                    name="city"
                    placeholder="Mall City"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>ZIP Code</label>
                  <input
                    className="modern-input"
                    type="text"
                    name="zipcode"
                    placeholder="12345"
                    value={formData.zipcode}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-primary" onClick={() => setStep(2)}>
                  Proceed to Payment
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="fade-in">
              <h2 style={{ marginBottom: '30px' }}>Select Payment Method</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '30px' }}>
                {[
                  { id: 'card', name: 'Credit Card', icon: '💳', desc: 'Secure payment via Stripe' },
                  { id: 'paypal', name: 'PayPal', icon: '🅿️', desc: 'Fast checkout with PayPal' },
                  { id: 'wallet', name: 'Digital Wallet', icon: '📱', desc: 'Apple Pay / Google Pay' },
                  { id: 'bank', name: 'Bank Transfer', icon: '🏦', desc: 'Direct wire transfer' },
                ].map(method => (
                  <div
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    style={{
                      padding: '20px',
                      border: `2px solid ${paymentMethod === method.id ? 'var(--primary)' : 'var(--glass-border)'}`,
                      borderRadius: '16px',
                      cursor: 'pointer',
                      background: paymentMethod === method.id ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      gap: '15px',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ fontSize: '2rem' }}>{method.icon}</div>
                    <div>
                      <p style={{ margin: 0, fontWeight: 700 }}>{method.name}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>{method.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {processing && (
                <div className="info-box" style={{ textAlign: 'center' }}>
                  <div className="spinner" style={{ margin: '0 auto 15px' }}></div>
                  <p>Securing your transaction...</p>
                </div>
              )}

              {paymentStatus.error && (
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', padding: '15px', borderRadius: '12px', marginBottom: '20px', color: 'var(--danger)', textAlign: 'center' }}>
                  ❌ {paymentStatus.error}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                <button className="btn-secondary" onClick={() => setStep(1)} disabled={processing}>
                  Back
                </button>
                <button
                  className="btn-primary"
                  onClick={handlePayment}
                  disabled={processing || !paymentMethod}
                >
                  {processing ? 'Processing...' : `Pay ₹${total.toFixed(2)} Now`}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="fade-in">
              <h2 style={{ marginBottom: '30px' }}>Review Your Order</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
                <div className="info-box">
                  <h4 style={{ margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Shipping Details</h4>
                  <p style={{ margin: '0 0 5px 0', fontWeight: 800 }}>{formData.name}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>{formData.address}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>{formData.city}, {formData.zipcode}</p>
                </div>
                <div className="info-box">
                  <h4 style={{ margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Payment Method</h4>
                  <p style={{ margin: 0, fontWeight: 800, textTransform: 'capitalize' }}>{paymentMethod}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>Encrypted & Secure</p>
                </div>
              </div>

              <h4 style={{ marginBottom: '15px' }}>Order Items</h4>
              <div className="info-box" style={{ padding: 0 }}>
                {cartItems.map((item, idx) => {
                  const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
                  return (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderBottom: idx < cartItems.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ fontSize: '1.5rem', background: 'var(--surface-light)', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {item.icon || '📦'}
                        </div>
                        <div>
                          <p style={{ margin: 0, fontWeight: 700 }}>{item.name}</p>
                          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span style={{ fontWeight: 800 }}>₹{(price * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="info-box" style={{ marginTop: '30px', background: 'rgba(99, 102, 241, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: 900 }}>
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--primary-light)' }}>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                <button className="btn-secondary" onClick={() => setStep(2)}>
                  Back
                </button>
                <button className="btn-primary" onClick={handlePayment}>
                  Confirm & Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
