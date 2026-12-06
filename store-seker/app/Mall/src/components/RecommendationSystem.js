import React, { useState, useEffect } from 'react';
import { sampleUsers } from '../data/sampleUsers';
import Concierge from './Concierge';

/* ================= SMART AI ENGINE ================= */

const CATEGORY_MAP = {
  'Software Engineer': ['Electronics', 'Tech', 'Books', 'Decor'],
  'Teacher': ['Books', 'Gifts', 'Fashion'],
  'Designer': ['Fashion', 'Gifts', 'Decor'],
  'Doctor': ['Optical', 'Gifts', 'Cafe'],
  'Lawyer': ['Books', 'Fashion', 'Cafe'],
  'Engineer': ['Electronics', 'Sports', 'Tech'],
  'Student': ['Books', 'Fashion', 'Food', 'Cafe'],
  'default': ['Fashion', 'Electronics', 'Food', 'Cafe']
};

const normalize = (v, max) => Math.min(v / max, 1);

const getUserProfile = (currentUser) => {
  if (!currentUser) return { interests: CATEGORY_MAP.default, budget: 500, type: 'guest' };
  const user = sampleUsers.find(u => u.username === currentUser);
  if (!user) return { interests: CATEGORY_MAP.default, budget: 500, type: 'guest' };

  return {
    interests: CATEGORY_MAP[user.occupation] || CATEGORY_MAP.default,
    budget: user.budget || 500,
    type: user.occupation
  };
};

/* ================= RECOMMENDERS ================= */

const generatePersonalizedStores = (currentUser, mallsData) => {
  if (!mallsData || mallsData.length === 0) return [];

  const allStores = mallsData.flatMap(m =>
    (m.stalls || []).map(s => ({ ...s, mallName: m.name, mallHighlights: m.highlights || [] }))
  );
  const profile = getUserProfile(currentUser);

  const scored = allStores.map(store => {
    // Category matching
    const categoryAffinity = profile.interests.some(interest =>
      store.category?.toLowerCase().includes(interest.toLowerCase())
    ) ? 1 : 0.3;

    // Rating and popularity
    const ratingScore = normalize(store.rating || 0, 5);
    const popularityScore = normalize(store.reviews || 50, 500);

    // Budget compatibility
    const avgPrice = store.items?.length
      ? store.items.reduce((a, i) => a + parseFloat(i.cost.replace(/[^\d.]/g, '')), 0) / store.items.length
      : profile.budget;
    const budgetScore = avgPrice <= profile.budget ? 1 : Math.max(0, 1 - (avgPrice - profile.budget) / profile.budget);

    // Mall highlight bonus
    const highlightBonus = store.mallHighlights.some(h =>
      profile.interests.some(interest => h.toLowerCase().includes(interest.toLowerCase()))
    ) ? 0.15 : 0;

    const score =
      categoryAffinity * 0.30 +
      ratingScore * 0.25 +
      popularityScore * 0.15 +
      budgetScore * 0.20 +
      highlightBonus +
      (store.rating >= 4.5 ? 0.10 : 0);

    return { store, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ store }, i) => ({
      id: store.id || store._id,
      name: store.name,
      category: store.category,
      floor: store.floor,
      rating: store.rating,
      reviews: store.reviews,
      reason: `Perfect match for ${profile.type || 'you'}`,
      discount: i % 3 === 0 ? 15 + i * 2 : null,
      mallName: store.mallName
    }));
};

const generateTrendingStores = (mallsData) => {
  if (!mallsData || mallsData.length === 0) return [];
  const allStores = mallsData.flatMap(m => (m.stalls || []).map(s => ({ ...s, mallName: m.name })));
  return allStores
    .map(s => ({ store: s, score: (s.reviews || 0) * (s.rating || 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ store }) => ({
      id: store.id || store._id,
      name: store.name,
      category: store.category,
      floor: store.floor,
      rating: store.rating,
      reason: 'Trending this week',
      mallName: store.mallName
    }));
};

const generateRecommendedItems = (mallsData, budget = 500) => {
  if (!mallsData || mallsData.length === 0) return [];
  const items = [];

  mallsData.forEach(mall => {
    (mall.stalls || []).forEach(store => {
      (store.items || []).forEach(item => {
        const price = parseFloat(item.cost.replace(/[^\d.]/g, ''));
        if (price <= budget * 1.2) { // Show items within 120% of budget
          const valueScore = (store.rating || 1) * (100 / (price || 1));

          items.push({
            ...item,
            valueScore,
            storeName: store.name,
            storeId: store.id || store._id,
            category: store.category,
            floor: store.floor,
            mallName: mall.name,
            mallId: mall.id || mall._id,
            storeRating: store.rating
          });
        }
      });
    });
  });

  return items.sort((a, b) => b.valueScore - a.valueScore).slice(0, 12);
};

const generateTopOffers = (mallsData) => {
  if (!mallsData || mallsData.length === 0) return [];
  const offers = [];

  mallsData.forEach(mall => {
    (mall.stalls || []).forEach(store => {
      (store.items || []).forEach(item => {
        const price = parseFloat(item.cost.replace(/[^\d.]/g, ''));
        if (price < 150) {
          offers.push({
            id: store.id || store._id,
            storeName: store.name,
            itemName: item.name,
            itemCost: item.cost,
            title: `🔥 ${item.name} Special Deal`,
            discount: 20 + Math.floor(Math.random() * 20),
            validUntil: 'Feb 28',
            code: store.name.toUpperCase().slice(0, 4) + Math.floor(Math.random() * 90),
            mallName: mall.name
          });
        }
      });
    });
  });

  return offers.sort(() => 0.5 - Math.random()).slice(0, 6);
};

/* ================= UI COMPONENT ================= */


export function RecommendationsSection({ onSelectMall, onShowToast, currentUser, userId, onAddToCart, onAddToWishlist, budget = 500 }) {
  const [mallsData, setMallsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [personalizedStores, setPersonalizedStores] = useState([]);
  const [trendingStores, setTrendingStores] = useState([]);
  const [recommendedItems, setRecommendedItems] = useState([]);
  const [topOffers, setTopOffers] = useState([]);
  const [chatStatus, setChatStatus] = useState('connecting');

  // Fetch live mall data from API
  useEffect(() => {
    const fetchMalls = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/malls');
        const data = await response.json();
        if (data.success && Array.isArray(data.data)) {
          setMallsData(data.data);
        } else if (Array.isArray(data)) {
          setMallsData(data);
        } else {
          setMallsData([]);
        }
      } catch (error) {
        console.error('Failed to fetch malls:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMalls();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Generate recommendations when data is ready
  useEffect(() => {
    const fetchPersonalized = async () => {
      if (!mallsData.length) return;

      try {
        const url = userId ? `http://localhost:5000/api/recommendations?userId=${userId}` : 'http://localhost:5000/api/recommendations';
        const res = await fetch(url);
        const data = await res.json();

        if (data && data.stores) {
          // Transform backend format to frontend format
          const transformed = data.stores.map((s, i) => ({
            id: s.id || s._id,
            name: s.name,
            category: s.category,
            rating: s.rating,
            reason: `Highly rated in ${s.category}`,
            discount: i % 2 === 0 ? 10 : null,
            mallName: s.mallName
          }));
          setPersonalizedStores(transformed);
        } else {
          setPersonalizedStores(generatePersonalizedStores(currentUser, mallsData));
        }
      } catch (err) {
        console.error('Failed to fetch personalized recommendations:', err);
        setPersonalizedStores(generatePersonalizedStores(currentUser, mallsData));
      }
    };

    if (mallsData.length > 0) {
      fetchPersonalized();
      setTrendingStores(generateTrendingStores(mallsData));
      setRecommendedItems(generateRecommendedItems(mallsData, budget));
      setTopOffers(generateTopOffers(mallsData));
    }
  }, [currentUser, mallsData, budget, userId]);

  const handleViewStore = (store) => {
    if (onSelectMall && store.mall) {
      onSelectMall(store.mall);
      onShowToast?.(`Navigating to ${store.mall.name}`);
    }
  };

  return (
    <div className="container-fluid py-4" style={{ background: 'var(--background)', minHeight: '100vh', color: 'var(--text)', overflowX: 'hidden' }}>
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <div style={{ textAlign: 'center' }}>
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading personalized recommendations...</p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '30px', maxWidth: '1700px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ minWidth: 0 }}>
            <h1 className="fw-bold mb-4" style={{ fontSize: '2.5rem', letterSpacing: '-1px' }}>🤖 AI Smart recommendations</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {/* Personalized */}
              <section>
                <h3 className="mb-4" style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8 }}>✨ Personalized for You</h3>
                <div className="d-flex gap-4 overflow-auto pb-3 hide-scrollbar flex-nowrap" style={{ paddingLeft: '2px' }}>
                  {personalizedStores.map(s => (
                    <div key={s.id} className="glass-card p-4 modern-hover" style={{ minWidth: 320, cursor: 'pointer', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease' }} onClick={() => handleViewStore(s)}>
                      <h5 style={{ fontWeight: 800, margin: 0 }}>{s.name}</h5>
                      <div style={{ color: 'var(--primary-light)', fontSize: '0.8rem', fontWeight: 750, marginBottom: 15, textTransform: 'uppercase' }}>{s.category}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: 10 }}>
                        <span style={{ color: '#fbbf24' }}>⭐</span>
                        <span style={{ fontWeight: 600 }}>{s.rating}</span>
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', flex: 1, lineHeight: 1.5 }}>{s.reason}</p>
                      {s.discount && <div className="mt-3"><span className="badge" style={{ background: 'var(--danger)', padding: '6px 12px', borderRadius: '8px' }}>{s.discount}% OFF</span></div>}
                    </div>
                  ))}
                </div>
              </section>

              {/* Items */}
              <section>
                <h3 className="mb-4" style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8 }}>🛍️ Smart Item Picks</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: '20px'
                }}>
                  {recommendedItems.slice(0, 8).map((i, idx) => (
                    <div key={idx} className="glass-card p-3 h-100 modern-hover" style={{ cursor: 'pointer', border: '1px solid var(--glass-border)', transition: 'all 0.3s ease' }} onClick={() => handleViewStore({
                      id: i.storeId, name: i.storeName, category: i.category, floor: 0, rating: i.storeRating,
                      mallName: i.mallName
                    })}>
                      <div className="item-badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-light)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>{i.category}</div>
                      <h6 style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.name}</h6>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: 12 }}>{i.storeName}</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text)', marginBottom: 5 }}>{i.cost}</div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Rating: ⭐ {i.storeRating}</div>

                      <div className="d-flex gap-2 mt-3" onClick={e => e.stopPropagation()}>
                        <button
                          className="btn-icon btn-sm"
                          onClick={() => onAddToWishlist?.(i)}
                          title="Add to Wishlist"
                          style={{ width: '36px', height: '36px' }}
                        >❤️</button>
                        <button
                          className="btn-primary btn-sm"
                          onClick={() => onAddToCart?.(i)}
                          style={{ flex: 1, fontWeight: 700 }}
                        >Add to Cart</button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Trending + Deals Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                <section>
                  <h4 className="mb-4" style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8 }}>📈 Trending</h4>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {trendingStores.map(s => (
                      <div key={s.id} className="glass-card p-3 modern-hover" style={{ cursor: 'pointer', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => handleViewStore(s)}>
                        <div>
                          <div style={{ fontWeight: 700 }}>{s.name}</div>
                          <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>{s.category}</div>
                        </div>
                        <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', fontSize: '0.7rem' }}>Rising</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="mb-4" style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8 }}>🏷️ Exclusive Deals</h4>
                  <div className="d-flex gap-3 overflow-auto pb-2 hide-scrollbar flex-nowrap">
                    {topOffers.map(o => (
                      <div key={o.id} className="glass-card p-4" style={{ minWidth: 280, border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--danger)', textTransform: 'uppercase', marginBottom: 5 }}>Limited Time</div>
                        <b style={{ fontSize: '1.1rem', marginBottom: 2 }}>{o.title}</b>
                        <p style={{ margin: '0 0 15px', fontSize: '0.85rem', opacity: 0.7 }}>{o.storeName}</p>

                        <div className="badge" style={{ alignSelf: 'flex-start', background: 'var(--danger)', padding: '6px 12px', borderRadius: '6px', fontWeight: 900, fontSize: '0.9rem' }}>
                          {o.discount}% OFF
                        </div>

                        <div style={{ marginTop: '20px', padding: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', textAlign: 'center' }}>
                          <span style={{ fontSize: '0.7rem', display: 'block', opacity: 0.5, marginBottom: 2 }}>CODE</span>
                          <span style={{ color: 'white', fontWeight: 900, letterSpacing: '2px' }}>{o.code}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* AI Assistant Sidebar */}
          <div style={{ position: 'sticky', top: '20px', height: 'calc(100vh - 40px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: '10px' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🤖</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 900, fontSize: '1.1rem' }}>AI Concierge</h3>
                <span style={{ fontSize: '0.7rem', color: chatStatus === 'connected' ? '#10b981' : chatStatus === 'error' ? '#ef4444' : '#f59e0b', fontWeight: 700 }}>
                  {chatStatus === 'connected' ? '● ONLINE' : chatStatus === 'error' ? '● OFFLINE' : '● CONNECTING...'}
                </span>
              </div>
            </div>
            <div className="glass-card" style={{ flex: 1, padding: 0, borderRadius: '24px', overflow: 'hidden' }}>
              <Concierge userId={userId} budget={budget} onStatusChange={setChatStatus} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
