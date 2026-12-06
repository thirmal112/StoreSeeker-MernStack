import React from 'react';

const OrderConfirmation = ({ order, onContinueShopping, onViewOrders }) => {
  return (
    <div className="confirmation-modal fade-in" style={{ padding: '60px 20px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-card" style={{ maxWidth: '600px', width: '100%', textAlign: 'center', padding: '50px' }}>
        <div style={{ marginBottom: '40px' }}>
          <div style={{
            fontSize: '5rem',
            color: 'var(--success)',
            marginBottom: '20px',
            filter: 'drop-shadow(0 0 15px rgba(16, 185, 129, 0.4))'
          }}>✓</div>
          <h1 style={{ margin: 0, fontWeight: 900, fontSize: '2.5rem' }}>Order Confirmed!</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '10px' }}>Thank you for choosing StoreSeeker</p>
        </div>

        <div className="info-box" style={{ textAlign: 'left', background: 'rgba(255, 255, 255, 0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Order ID</span>
            <span style={{ fontWeight: 800 }}>{order.orderId}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Date</span>
            <span>{order.date}</span>
          </div>
        </div>

        <h3 style={{ textAlign: 'left', marginBottom: '15px', marginTop: '30px' }}>Items Ordered</h3>
        <div style={{ display: 'grid', gap: '12px', marginBottom: '30px' }}>
          {order.items.map((item, idx) => {
            const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <div style={{ fontSize: '1.8rem' }}>{item.icon || '📦'}</div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <p style={{ margin: 0, fontWeight: 700 }}>{item.name}</p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.storeName} × {item.quantity}</p>
                </div>
                <span style={{ fontWeight: 800, color: 'var(--primary-light)' }}>₹{(price * item.quantity).toFixed(2)}</span>
              </div>
            );
          })}
        </div>

        <div className="info-box" style={{ background: 'rgba(99, 102, 241, 0.08)', border: '1px solid var(--primary-light)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 900 }}>
            <span>Total Paid</span>
            <span style={{ color: 'var(--primary-light)' }}>₹{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="info-box" style={{ textAlign: 'left', marginTop: '20px' }}>
          <h4 style={{ margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px', color: 'var(--text-muted)' }}>Delivery Details</h4>
          <p style={{ margin: 0, fontWeight: 700 }}>{order.name}</p>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>{order.address}, {order.city} {order.zipcode}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '40px' }}>
          <button className="btn-secondary" onClick={onContinueShopping}>
            Continue Shopping
          </button>
          <button className="btn-primary" onClick={onViewOrders}>
            View Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
