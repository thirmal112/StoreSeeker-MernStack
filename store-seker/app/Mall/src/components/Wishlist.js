import React from 'react';

const Wishlist = ({ wishlistItems, onRemoveFromWishlist, onClose, onAddToCart }) => {
  return (
    <div className="container-fluid py-5 fade-in" style={{ background: 'var(--background)', minHeight: '100vh', color: 'var(--text)' }}>
      <div className="container">
        {/* Header Section */}
        <div className="glass-card p-4 mb-5" style={{ border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ fontSize: '2.5rem' }}>❤️</div>
              <div>
                <h1 className="fw-bold mb-1" style={{ fontSize: '2rem', letterSpacing: '-0.5px' }}>My Wishlist</h1>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontWeight: 500 }}>{wishlistItems.length} curated items for you</p>
              </div>
            </div>
            <button
              className="btn-primary"
              onClick={onClose}
              style={{ padding: '12px 24px', borderRadius: '12px', fontWeight: 700 }}
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Wishlist Items Grid */}
        <div>
          {wishlistItems.length > 0 ? (
            <div className="row g-4">
              {wishlistItems.map((item, index) => (
                <div key={index} className="col-lg-4 col-md-6">
                  <div className="glass-card p-4 h-100" style={{
                    position: 'relative',
                    border: '1px solid var(--glass-border)',
                    transition: 'all 0.3s ease'
                  }}>
                    {/* Remove Button */}
                    <button
                      onClick={() => onRemoveFromWishlist(index)}
                      style={{
                        position: 'absolute',
                        top: 15,
                        right: 15,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)',
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        color: 'var(--danger)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'var(--danger-light)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                      title="Remove from wishlist"
                    >
                      ✕
                    </button>

                    {/* Item Info */}
                    <div style={{ fontSize: '3rem', marginBottom: 20 }}>
                      {item.icon || '🛍️'}
                    </div>

                    <h5 className="fw-bold mb-1">{item.name}</h5>
                    <div style={{ color: 'var(--primary-light)', fontSize: '0.85rem', fontWeight: 700, marginBottom: 15 }}>
                      {item.storeName || 'Premium Store'}
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)' }}>
                        ₹{item.price?.toFixed(2) || 'N/A'}
                      </div>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          onAddToCart(item);
                          onRemoveFromWishlist(index);
                        }}
                        style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '0.9rem' }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-5 text-center" style={{ border: '1px solid var(--glass-border)' }}>
              <div style={{ fontSize: '4rem', marginBottom: 20 }}>❤️</div>
              <h3 className="fw-bold mb-3">Your wishlist is empty</h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
                Explore our premium malls and save your favorite items for later by tapping the heart icon.
              </p>
              <button
                className="btn-primary mt-4"
                onClick={onClose}
                style={{ padding: '12px 30px' }}
              >
                Go Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
