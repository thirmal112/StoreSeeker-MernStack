import React, { useState } from 'react';
import IndoorNavigation from './IndoorNavigation';

const StoreseekerNew = ({ mall, userId, onBack, onAddToCart, onAddToWishlist }) => {
  const [selectedStall, setSelectedStall] = useState(null);
  const [showNavigation, setShowNavigation] = useState(false);
  const [navigationTarget, setNavigationTarget] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const fetchReviews = async (stallId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/reviews?targetId=${stallId}`);
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch (err) { console.error(err); }
  };

  const submitReview = async () => {
    if (!reviewComment || !userId) {
      alert('Please login to submit a review');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          targetId: selectedStall._id || selectedStall.id,
          targetType: 'Store',
          rating: reviewRating,
          comment: reviewComment
        })
      });
      const data = await res.json();
      if (data.success) {
        alert('Review submitted! +5 points.');
        setReviewComment('');
        fetchReviews(selectedStall._id || selectedStall.id);
      }
    } catch (err) { console.error(err); }
  };

  React.useEffect(() => {
    if (selectedStall) fetchReviews(selectedStall._id || selectedStall.id);
  }, [selectedStall]);



  const handleStartNavigation = (stallName) => {
    setNavigationTarget(stallName);
    setShowNavigation(true);
  };

  const handleDirectionToMall = () => {
    if (mall.coordinates?.lat && mall.coordinates?.lng) {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${mall.coordinates.lat},${mall.coordinates.lng}`;
      window.open(url, '_blank');
    } else {
      const query = encodeURIComponent(`${mall.name}, ${mall.location}`);
      const url = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
      window.open(url, '_blank');
    }
  };

  if (showNavigation) {
    return (
      <IndoorNavigation
        mall={mall}
        targetStoreName={navigationTarget}
        onBack={() => {
          setShowNavigation(false);
          setNavigationTarget(null);
        }}
      />
    );
  }

  return (
    <div className="store-seeker fade-in" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ marginBottom: '20px' }}>← Back to Malls</button>

      {/* Mall Header */}
      <div className="glass-card" style={{ marginBottom: '30px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: `url(${mall.image})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2, zIndex: 0
        }} />
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', margin: '0 0 10px 0' }}>{mall.name}</h1>
            <p style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '600px' }}>{mall.description}</p>
            <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
              <span className="badge">⭐ {mall.rating} Rating</span>
              <span className="badge">📍 {mall.location}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-secondary" onClick={handleDirectionToMall}>
              🚗 Directions to Mall
            </button>
            <button className="btn-primary" onClick={() => setShowNavigation(true)}>
              🗺️ Indoor Navigation
            </button>
          </div>
        </div>
      </div>

      {selectedStall ? (
        /* Stall Details View */
        <div className="glass-card fade-in">
          <button className="btn-ghost" onClick={() => setSelectedStall(null)} style={{ marginBottom: '15px' }}>← Back to Directory</button>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '30px' }}>
            <div>
              <img src={selectedStall.image} alt={selectedStall.name} style={{ width: '100%', borderRadius: '12px', marginBottom: '15px' }} />
              <button className="btn-primary" style={{ width: '100%' }} onClick={() => handleStartNavigation(selectedStall.name)}>
                📍 Navigate Here
              </button>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0 }}>{selectedStall.name}</h2>
                <span className="badge">{selectedStall.category}</span>
              </div>

              <p>{selectedStall.directions}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '25px 0', background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>🕒</span>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5, textTransform: 'uppercase' }}>Opening Hours</div>
                    <div style={{ fontWeight: 600 }}>{selectedStall.hours || '10:00 AM - 10:00 PM'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>📞</span>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5, textTransform: 'uppercase' }}>Contact Info</div>
                    <div style={{ fontWeight: 600 }}>{selectedStall.contact || '+91 40-1234-5678'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>🏢</span>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5, textTransform: 'uppercase' }}>Location</div>
                    <div style={{ fontWeight: 600 }}>{selectedStall.floor || 'Ground Floor'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>📍</span>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5, textTransform: 'uppercase' }}>Section</div>
                    <div style={{ fontWeight: 600 }}>{selectedStall.section || 'Main Wing'}</div>
                  </div>
                </div>
              </div>

              <h3>Products</h3>
              <div className="products-grid">
                {selectedStall.items.map((item, idx) => (
                  <div key={idx} className="product-card">
                    <div className="product-image-container">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="product-image"
                          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                        />
                      ) : null}
                      <div className="product-emoji-fallback" style={{ display: item.image ? 'none' : 'flex' }}>
                        {item.icon}
                      </div>
                    </div>
                    <div className="product-info">
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <span className="product-name">{item.name}</span>
                          <span style={{ fontSize: '1.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', padding: '5px' }}>{item.icon}</span>
                        </div>
                        {item.description ? <p className="product-desc">{item.description}</p> : <p className="product-desc" style={{ fontStyle: 'italic', opacity: 0.5 }}>No description available</p>}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '15px' }}>
                        <span className="product-price">{item.cost}</span>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            className="btn-icon"
                            onClick={(e) => { e.stopPropagation(); onAddToWishlist({ ...item, storeName: selectedStall.name }); }}
                            title="Add to Wishlist"
                          >
                            ❤️
                          </button>
                          <button
                            className="btn-sm"
                            onClick={(e) => { e.stopPropagation(); onAddToCart({ ...item, storeName: selectedStall.name }); }}
                          >
                            Add +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <h3>Reviews</h3>
              <div style={{ marginBottom: '20px', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      style={{ cursor: 'pointer', fontSize: '1.5rem', color: star <= reviewRating ? '#ffd700' : '#444' }}
                      onClick={() => setReviewRating(star)}
                    >⭐</span>
                  ))}
                </div>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience..."
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #444', background: 'transparent', color: 'white', marginBottom: '10px' }}
                />
                <button className="btn-primary" onClick={submitReview}>Submit Review</button>
              </div>

              <div className="reviews-list">
                {reviews.length > 0 ? reviews.map((r, i) => (
                  <div key={i} style={{ borderBottom: '1px solid #444', padding: '10px 0' }}>
                    <div style={{ color: '#ffd700' }}>{'⭐'.repeat(r.rating)}</div>
                    <p style={{ margin: '5px 0' }}>{r.comment}</p>
                    <small style={{ opacity: 0.6 }}>User: {r.userId?.username || 'Anonymous'}</small>
                  </div>
                )) : <p>No reviews yet. Be the first!</p>}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Directory Grid View */
        /* Directory Grid View */
        <div className="directory-grid">
          {mall.stalls && mall.stalls.map((stall, index) => (
            <div key={stall._id || index} className="store-card fade-in" onClick={() => setSelectedStall(stall)}>
              <div className="store-image-container">
                <img src={stall.image} alt={stall.name} className="store-bg-image" onError={(e) => { e.target.style.display = 'none' }} />
                <div className="store-overlay"></div>
                <span className="store-category-tag">{stall.category}</span>
              </div>
              <div className="store-content">
                <div className="store-header">
                  <h3 className="store-title">{stall.name}</h3>
                  <span className={`status-dot ${stall.isOpen ? 'online' : 'offline'}`} title={stall.isOpen ? 'Open' : 'Closed'}></span>
                </div>
                <div className="store-info-row">
                  <span>🏢 {stall.floor}</span>
                  <span>📍 {stall.section}</span>
                </div>
                <button className="btn-view-details">Explore Store</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


export default StoreseekerNew;
