import React, { useEffect, useState, useMemo } from "react";
import axios from 'axios';

const Offers = ({ onShowToast, userId }) => {
  /* ---------------- DATA (20 PROFESSIONAL OFFERS) ---------------- */
  const masterOffers = [
    { id: 1, store: "Nike", discount: "40% OFF", desc: "Elite Running Series Sale", icon: "👟", color: "#FF6B6B", cat: "Sports", code: "NIKE40" },
    { id: 2, store: "Adidas", discount: "35% OFF", desc: "Summer Performance Gear", icon: "🏃", color: "#2ED573", cat: "Sports", code: "ADI35" },
    { id: 3, store: "Starbucks", discount: "25% OFF", desc: "Morning Ritual Combo", icon: "☕", color: "#4ECDC4", cat: "Food", code: "STAR25" },
    { id: 4, store: "McDonalds", discount: "20% OFF", desc: "Premium Family Feast", icon: "🍔", color: "#FF4757", cat: "Food", code: "MCD20" },
    { id: 5, store: "Dominos", discount: "30% OFF", desc: "Gourmet Pizza Night", icon: "🍕", color: "#FF6348", cat: "Food", code: "DOM30" },
    { id: 6, store: "Apple", discount: "15% OFF", desc: "Immersive Audio Experience", icon: "🍎", color: "#5F27CD", cat: "Electronics", code: "APPLE15" },
    { id: 7, store: "Samsung", discount: "18% OFF", desc: "Next-Gen Mobile Offers", icon: "📱", color: "#3742FA", cat: "Electronics", code: "SAM18" },
    { id: 8, store: "Sony", discount: "22% OFF", desc: "Studio Fidelity Series", icon: "🎧", color: "#1e90ff", cat: "Electronics", code: "SONY22" },
    { id: 9, store: "Zara", discount: "50% OFF", desc: "Haute Couture Summer", icon: "👗", color: "#F7B731", cat: "Fashion", code: "ZARA50" },
    { id: 10, store: "H&M", discount: "60% OFF", desc: "Seasonal Wardrobe Clearout", icon: "👔", color: "#1ABC9C", cat: "Fashion", code: "HM60" },
    { id: 11, store: "Forever 21", discount: "45% OFF", desc: "Curated Trend Outfits", icon: "🧥", color: "#ff9f43", cat: "Fashion", code: "F2145" },
    { id: 12, store: "Sephora", discount: "30% OFF", desc: "Luxe Beauty Rituals", icon: "💄", color: "#EE5A6F", cat: "Beauty", code: "SEPH30" },
    { id: 13, store: "Lakme", discount: "25% OFF", desc: "Professional Makeup Sets", icon: "💅", color: "#e84393", cat: "Beauty", code: "LAK25" },
    { id: 14, store: "Nykaa", discount: "35% OFF", desc: "Essential Glow Bundles", icon: "🧴", color: "#fd79a8", cat: "Beauty", code: "NYK35" },
    { id: 15, store: "Decathlon", discount: "40% OFF", desc: "Pro-Series Fitness Gear", icon: "🏋️", color: "#00b894", cat: "Sports", code: "DEC40" },
    { id: 16, store: "Reliance Digital", discount: "20% OFF", desc: "High-Performance Computing", icon: "💻", color: "#0984e3", cat: "Electronics", code: "REL20" },
    { id: 17, store: "Puma", discount: "33% OFF", desc: "Signature Footwear Collection", icon: "👟", color: "#d63031", cat: "Sports", code: "PUMA33" },
    { id: 18, store: "Burger King", discount: "25% OFF", desc: "Signature Flame-Grilled Deal", icon: "🍟", color: "#e17055", cat: "Food", code: "BK25" },
    { id: 19, store: "Pizza Hut", discount: "28% OFF", desc: "Weekend Artisanal Specials", icon: "🍕", color: "#d63031", cat: "Food", code: "PH28" },
    { id: 20, store: "Croma", discount: "18% OFF", desc: "State-of-the-art Appliances", icon: "📺", color: "#2d3436", cat: "Electronics", code: "CROM18" },
  ];

  const [offers, setOffers] = useState(masterOffers);
  const [claimed, setClaimed] = useState([]);
  const [tab, setTab] = useState("available");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Load claimed offers from Server
  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:5000/api/offers/${userId}`)
        .then(res => {
          if (res.data.success) {
            setClaimed(res.data.data);
          }
        })
        .catch(err => console.error("Failed to load offers", err));
    } else {
      const saved = localStorage.getItem("walletOffers");
      if (saved) setClaimed(JSON.parse(saved));
    }
  }, [userId]);

  // Sync claimed status to available offers list
  useEffect(() => {
    setOffers(prev => prev.map(o => ({
      ...o,
      claimed: claimed.some(c => c.offerId === o.id || c.id === o.id)
    })));
  }, [claimed]);

  const claimOffer = async (offer) => {
    if (claimed.some(c => c.offerId === offer.id || c.id === offer.id)) return;

    // Optimistic UI update
    const newClaim = {
      ...offer,
      offerId: offer.id,
      claimedAt: new Date().toISOString(),
      status: "active",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };

    setClaimed(prev => [newClaim, ...prev]);

    if (userId) {
      try {
        await axios.post('http://localhost:5000/api/offers/claim', { userId, offer });
        if (onShowToast) onShowToast(`🎁 ${offer.discount} claimed! +5 Points Reward`);
      } catch (err) {
        console.error(err);
        if (onShowToast) onShowToast("Failed to sync claim", "error");
      }
    } else {
      if (onShowToast) onShowToast(`🎁 ${offer.discount} saved locally!`);
      localStorage.setItem("walletOffers", JSON.stringify([...claimed, newClaim]));
    }

    setTab("wallet");
  };

  const categories = ["All", ...new Set(masterOffers.map(o => o.cat))];

  const filteredOffers = useMemo(() => {
    return offers.filter(o => {
      const c = category === "All" || o.cat === category;
      const s = o.store.toLowerCase().includes(search.toLowerCase()) || o.desc.toLowerCase().includes(search.toLowerCase());
      return c && s && !o.claimed; // Only show unclaimed in 'available'
    });
  }, [offers, search, category]);

  const calculateExpiry = (expiryDate) => {
    if (!expiryDate) return "7 Days left";
    const days = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days > 0 ? `${days} Days left` : "Expired";
  };

  return (
    <div className="container-fluid py-5 fade-in" style={{ background: 'var(--background)', minHeight: '100vh', color: 'var(--text)' }}>
      <div className="container">
        {/* Header Section */}
        <div className="glass-card p-5 mb-5 text-center" style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
          border: '1px solid var(--glass-border)'
        }}>
          <h1 className="fw-bold mb-2" style={{ fontSize: '3rem', letterSpacing: '-1px' }}>Offers Center</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: 600, margin: '0 auto' }}>
            Curated premium deals and exclusive member-only savings across our global malls.
          </p>
        </div>

        {/* Controls Section */}
        <div className="row g-4 mb-5">
          <div className="col-md-8">
            <input
              placeholder="Search premium offers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="premium-input"
              style={{ padding: '15px 25px', width: '100%' }}
            />
          </div>
          <div className="col-md-4">
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="premium-input"
              style={{ width: '100%', cursor: 'pointer' }}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="d-flex gap-3 mb-4">
          <button
            onClick={() => setTab("available")}
            className={`btn-primary ${tab !== "available" ? "ghost" : ""}`}
            style={{ padding: '12px 30px', borderRadius: '12px' }}
          >
            🔥 Available Deals
          </button>
          <button
            onClick={() => setTab("wallet")}
            className={`btn-primary ${tab !== "wallet" ? "ghost" : ""}`}
            style={{ padding: '12px 30px', borderRadius: '12px' }}
          >
            💼 My Wallet ({claimed.length})
          </button>
        </div>

        {/* Content Section */}
        {tab === "available" ? (
          <div className="row g-4">
            {filteredOffers.map(o => (
              <div key={o.id} className="col-lg-4 col-md-6">
                <div className="glass-card h-100 overflow-hidden" style={{ border: '1px solid var(--glass-border)' }}>
                  <div style={{ background: o.color + '22', padding: '30px', textAlign: 'center', borderBottom: '1px solid var(--glass-border)' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: 15 }}>{o.icon}</div>
                    <div className="badge" style={{ background: o.color, fontSize: '1.1rem', padding: '8px 20px', borderRadius: '100px' }}>
                      {o.discount}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="fw-bold mb-1">{o.store}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: 20 }}>{o.desc}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="badge ghost" style={{ fontSize: '0.75rem' }}>{o.cat}</span>
                      <button
                        onClick={() => claimOffer(o)}
                        className="btn-primary"
                        style={{ padding: '8px 20px', borderRadius: '10px' }}
                      >
                        Claim Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredOffers.length === 0 && (
              <div className="col-12 text-center py-5">
                <p style={{ color: 'var(--text-muted)' }}>No offers found matching your criteria.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {claimed.length === 0 ? (
              <div className="col-12 text-center py-5 glass-card" style={{ border: '1px solid var(--glass-border)' }}>
                <div style={{ fontSize: '3rem', marginBottom: 20 }}>💼</div>
                <h4 className="fw-bold">Your wallet is empty</h4>
                <p style={{ color: 'var(--text-muted)' }}>Claimed offers will appear here automatically.</p>
              </div>
            ) : (
              claimed.map((o, idx) => (
                <div key={idx} className="col-lg-4 col-md-6">
                  <div className="glass-card p-4 h-100" style={{ border: '1px solid var(--glass-border)', borderLeft: `4px solid ${o.color}` }}>

                    {/* Expiry Badge */}
                    <div className="d-flex justify-content-between mb-3">
                      <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                        ⏳ {calculateExpiry(o.expiresAt)}
                      </span>
                      <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>Active</span>
                    </div>

                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="fw-bold m-0">{o.store}</h5>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>{o.description || o.desc}</p>
                      </div>
                      <b style={{ color: o.color, fontSize: '1.2rem' }}>{o.discount}</b>
                    </div>

                    {/* QR Code Placeholder */}
                    <div style={{ background: 'white', padding: '15px', borderRadius: '12px', textAlign: 'center', marginBottom: 15 }}>
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${o.code}`}
                        alt="QR Code"
                        style={{ width: '100px', height: '100px', mixBlendMode: 'multiply' }}
                      />
                      <div style={{ marginTop: 5, color: 'black', fontWeight: 'bold', letterSpacing: 2 }}>{o.code}</div>
                    </div>

                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 15, textAlign: 'center' }}>
                      Claimed on {new Date(o.claimedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;
