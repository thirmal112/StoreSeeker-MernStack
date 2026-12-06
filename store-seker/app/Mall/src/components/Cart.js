import React from 'react';

const Cart = ({ items, onRemove, onClear, onCheckout, onBack, budget = 500 }) => {
  const total = items.reduce((sum, item) => {
    // Handle both "cost" and "price" fields, and various formats
    let price = 0;
    const costValue = item.cost || item.price;
    
    if (costValue) {
      const costStr = costValue.toString();
      
      // Try to extract number from various formats
      const match = costStr.match(/(\d+(?:\.\d+)?)/);
      if (match) {
        price = parseFloat(match[1]);
      } else if (typeof costValue === 'number') {
        price = costValue;
      }
    }
    
    // If price is still 0, try to get it from the item name or use a default
    if (price === 0) {
      const priceMap = {
        'Mens Blazer': 5999,
        'Leather Loafers': 4599,
        'Floral Dress': 3299,
        'Knit Sweater': 2599
      };
      price = priceMap[item.name] || 100;
    }
    
    return sum + (price * item.quantity);
  }, 0);

  const budgetUsage = (total / budget) * 100;
  const isOverBudget = total > budget;

  return (
    <div className="cart-panel fade-in">
      <div className="cart-header" style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontWeight: 900 }}>Your Cart</h2>
          <div className="badge" style={{ background: 'var(--primary)', color: 'white', padding: '8px 16px', borderRadius: '12px', fontSize: '1.2rem' }}>
            {items.length} Items
          </div>
        </div>

        {/* Budget Tracker UI */}
        <div style={{
          width: '100%',
          padding: '15px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '12px',
          border: `1px solid ${isOverBudget ? '#ef4444' : 'var(--glass-border)'}`,
          boxShadow: isOverBudget ? '0 0 15px rgba(239, 68, 68, 0.2)' : 'none',
          transition: 'all 0.3s ease'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Budget Tracker</span>
            <span style={{
              fontSize: '0.9rem',
              fontWeight: 800,
              color: isOverBudget ? '#ef4444' : '#10b981'
            }}>
              {isOverBudget ? '⚠️ Over Budget!' : `${Math.round(budgetUsage)}% Used`}
            </span>
          </div>
          <div style={{
            height: '10px',
            width: '100%',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '5px',
            overflow: 'hidden',
            marginBottom: '10px'
          }}>
            <div style={{
              height: '100%',
              width: `${Math.min(budgetUsage, 100)}%`,
              background: isOverBudget ? 'linear-gradient(90deg, #ef4444, #b91c1c)' : 'linear-gradient(90deg, #10b981, #059669)',
              transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              borderRadius: '5px'
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Spent: <b style={{ color: 'var(--text)' }}>₹{total.toFixed(2)}</b></span>
            <span style={{ color: 'var(--text-muted)' }}>Remaining: <b style={{ color: isOverBudget ? '#ef4444' : 'var(--primary-light)' }}>
              ₹{Math.max(0, budget - total).toFixed(2)}
            </b></span>
          </div>
        </div>
      </div>

      {items.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '30px', alignItems: 'start' }}>
          <div className="cart-items">
            {items.map((item, idx) => {
              let price = 0;
              const costValue = item.cost || item.price;
              
              if (costValue) {
                const costStr = costValue.toString();
                const match = costStr.match(/(\d+(?:\.\d+)?)/);
                if (match) {
                  price = parseFloat(match[1]);
                } else if (typeof costValue === 'number') {
                  price = costValue;
                }
              }
              
              // If price is still 0, try to get it from the item name or use a default
              if (price === 0) {
                const priceMap = {
                  'Mens Blazer': 5999,
                  'Leather Loafers': 4599,
                  'Floral Dress': 3299,
                  'Knit Sweater': 2599
                };
                price = priceMap[item.name] || 100;
              }
              
              const itemTotal = price * item.quantity;
              console.log('Item', item.name, 'price:', price, 'itemTotal:', itemTotal);
              return (
                <div key={idx} className="cart-item">
                  <div className="cart-item-image">
                    {item.icon || '📦'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '1.4rem' }}>
                      {item.name}
                    </h3>
                    <p style={{ margin: '0 0 12px 0', color: 'var(--text-muted)' }}>
                      Store: <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{item.storeName}</span>
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                      <button
                        className="qty-btn"
                        onClick={() => onRemove(idx, 'decrease')}
                      >
                        −
                      </button>
                      <span style={{ minWidth: 40, textAlign: 'center', fontWeight: 800, fontSize: '1.2rem' }}>
                        {item.quantity}
                      </span>
                      <button
                        className="qty-btn"
                        onClick={() => onRemove(idx, 'increase')}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontWeight: 900, color: 'var(--primary-light)', fontSize: '1.5rem' }}>
                      ₹{itemTotal.toFixed(2)}
                    </p>
                    <button
                      className="remove-btn"
                      onClick={() => onRemove(idx, 'remove')}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-footer">
            <h3 style={{ marginTop: 0, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
              <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
              <span style={{ fontWeight: 600 }}>₹{total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 25, paddingTop: 15, borderTop: '1px solid var(--glass-border)' }}>
              <span style={{ fontWeight: 800, fontSize: '1.4rem' }}>Total</span>
              <span style={{ fontWeight: 900, color: 'var(--primary-light)', fontSize: '1.6rem' }}>
                ₹{total.toFixed(2)}
              </span>
            </div>
            <button className="btn-primary" onClick={onCheckout} style={{ width: '100%', marginBottom: 12 }}>
              Secure Checkout
            </button>
            <button className="btn-secondary" onClick={onClear} style={{ width: '100%' }}>
              Clear Cart
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: 60, textAlign: 'center' }}>
          <p style={{ fontSize: '5rem', margin: '0 0 20px 0' }}>🛒</p>
          <h2 style={{ margin: '0 0 10px 0' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 30 }}>Looks like you haven't added anything to your cart yet.</p>
          <button className="btn-primary" onClick={onBack}>Go Shopping</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
