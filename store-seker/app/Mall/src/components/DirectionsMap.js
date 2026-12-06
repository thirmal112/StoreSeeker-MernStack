import React, { useState, useEffect } from 'react';
import geolocationService from '../services/GeolocationService';

const DirectionsMap = ({ store, mall, onClose }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [distance, setDistance] = useState(null);

  // Get user location on mount
  useEffect(() => {
    let intervalId = null;
    const poll = async () => {
      if (!geolocationService.isAvailable()) return;
      try {
        const location = await geolocationService.getCurrentLocation();
        setUserLocation(location);

        // Calculate distance if store has coordinates
        if (store.coordinates?.lat && store.coordinates?.lng) {
          const dist = geolocationService.calculateDistance(
            location.lat,
            location.lng,
            store.coordinates.lat,
            store.coordinates.lng
          );
          setDistance(dist);
        }
      } catch (err) {
        // ignore location errors but stop polling if permission denied
        console.log('Location unavailable:', err.message);
      }
    };

    // Start immediate poll and then periodic updates for 'live' location
    poll();
    intervalId = setInterval(poll, 5000); // update every 5s

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [store]);

  const openInMaps = () => {
    // Build a rich text query so Google Maps can find the exact store
    const parts = [];
    if (store.name) parts.push(store.name);          // e.g. "Café Coffee Day"
    if (store.category) parts.push(store.category);  // e.g. "Cafe"
    if (store.floor) parts.push(store.floor);        // e.g. "2nd Floor"
    if (store.section) parts.push(store.section);    // e.g. "Food Court"
    if (mall?.name) parts.push(mall.name);           // e.g. "Nexus Mall"
    if (mall?.address) parts.push(mall.address);     // full mall address

    const query = encodeURIComponent(parts.join(', '));

    // If user location available, use origin/destination parameters per Maps URL API
    if (userLocation) {
      const origin = `${userLocation.lat},${userLocation.lng}`;
      const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${query}`;
      window.open(url, '_blank');
      return;
    }

    // Fallback: search by query
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  };

  // Normalized 0–1 coordinates for the store on the mall floor plan
  const hasIndoorPosition =
    typeof store.mapX === 'number' &&
    typeof store.mapY === 'number' &&
    store.mapX >= 0 && store.mapX <= 1 &&
    store.mapY >= 0 && store.mapY <= 1;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ color: '#03000bff', margin: 0 }}>📍 {store.name}</h2>
          <button 
            onClick={onClose} 
            style={{
              background: 'none',
              border: 'none',
              fontSize: 24,
              cursor: 'pointer',
              color: '#1a472a',
              padding: '4px 8px'
            }}
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Two-column layout: Location info + Maps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 1fr', gap: 24, marginBottom: 32 }}>
          {/* Left: Location Details */}
          <div>
            <h4 style={{ color: '#f4070bff', margin: '0 0 12px 0' }}>📍 Location Details</h4>
            <div style={{ background: '#f8f9fa', padding: 12, borderRadius: 8, border: '1px solid var(--border)', marginBottom: 12 }}>
              <p className="small" style={{ margin: '0 0 6px 0' }}>
                <strong style={{ color: '#1a472a' }}>Store:</strong> {store.name}
              </p>
              {store.category && (
                <p className="small" style={{ margin: '0 0 6px 0' }}>
                  <strong style={{ color: '#1a472a' }}>Category:</strong> {store.category}
                </p>
              )}
              <p className="small" style={{ margin: '0 0 6px 0' }}>
                <strong style={{ color: '#1a472a' }}>Mall:</strong> {mall?.name || 'Mall'}
              </p>
              <p className="small" style={{ margin: '0 0 6px 0' }}>
                <strong style={{ color: '#1a472a' }}>Floor:</strong> {store.floor || '2nd Floor'}
              </p>
              <p className="small" style={{ margin: '0 0 6px 0' }}>
                <strong style={{ color: '#1a472a' }}>Section:</strong> {store.section || 'West Wing'}
              </p>
              {distance && (
                <p className="small" style={{ margin: '6px 0 0 0', color: '#e8b923', fontWeight: 600 }}>
                  📏 {distance.toFixed(2)} km away
                </p>
              )}
            </div>

            {store.contact && (
              <div style={{ marginBottom: 12 }}>
                <h5 style={{ color: '#f80707ff', margin: '0 0 6px 0', fontSize: 12 }}>☎️ Contact</h5>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1a472a' }}>{store.contact}</p>
              </div>
            )}

            {/* Store marker */}
            {store.hours && (
              <div style={{ marginBottom: 12 }}>
                <h5 style={{ color: '#f70404ff', margin: '0 0 6px 0', fontSize: 12 }}>🕐 Hours</h5>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#f71ba3ff' }}>{store.hours}</p>
              </div>
            )}

            <button
              className="primary"
              onClick={openInMaps}
              style={{ width: '100%', marginTop: 12, padding: '10px 12px' }}
            >
              🗺️ Open Full Directions
            </button>
          </div>

          {/* Right: Maps Section */}
          <div>
            <h4 style={{ color: '#f70713ff', margin: '0 0 12px 0' }}>🗺️ Indoor Floor Plan</h4>
            
            {/* Floor Plan Visualization */}
            <div
              style={{
                position: 'relative',
                background: 'linear-gradient(135deg, #ecf0f1 0%, #dde4e6 100%)',
                borderRadius: 10,
                width: '100%',
                height: 260,
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                border: '2px solid var(--border)',
                marginBottom: 12
              }}
            >
              {/* Grid background */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 8,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(189,195,199,0.15) 0, rgba(189,195,199,0.15) 1px, transparent 1px, transparent 24px),' +
                    'repeating-linear-gradient(180deg, rgba(189,195,199,0.15) 0, rgba(189,195,199,0.15) 1px, transparent 1px, transparent 24px)',
                }}
              />

              {/* Store marker */}
              {hasIndoorPosition && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${store.mapX * 100}%`,
                    top: `${store.mapY * 100}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                    boxShadow: '0 0 0 6px rgba(231, 76, 60, 0.2), 0 4px 12px rgba(0,0,0,0.2)',
                    color: 'white',
                    fontSize: 20,
                    zIndex: 10,
                    /* animation: 'pulse 2s infinite' */
                  }}
                  title={store.name}
                >
                  📍
                </div>
              )}

              {/* If store has real-world coordinates, embed a live map showing route/marker */}
              {store.coordinates?.lat && store.coordinates?.lng && (
                <div style={{ marginTop: 12 }}>
                  <h5 style={{ margin: '8px 0' }}>Live Location Map</h5>
                  <div style={{ width: '100%', height: 220, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)' }}>
                    {
                      // Build Google Maps directions URL. If we have userLocation use it as origin else show marker at destination
                    }
                    <iframe
                      title="store-directions"
                      src={(() => {
                        try {
                          const dest = `${store.coordinates.lat},${store.coordinates.lng}`;
                          if (userLocation && userLocation.lat && userLocation.lng) {
                            const origin = `${userLocation.lat},${userLocation.lng}`;
                            return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=walking`;
                          }
                          // show place marker if origin unknown
                          return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}`;
                        } catch (e) {
                          return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.name || mall?.name || 'Mall')}`;
                        }
                      })()}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                    />
                  </div>
                </div>
              )}

              {/* Legend */}
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  bottom: 12,
                  background: 'rgba(255,255,255,0.95)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 11,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                  border: '1px solid rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ fontWeight: 700, color: '#060af3ff', marginBottom: 2 }}>{mall?.name || 'Mall'}</div>
                <div style={{ color: '#f508d5ff', fontSize: 10 }}>
                  {store.floor || '2nd Floor'} • {store.section || 'West Wing'}
                </div>
              </div>

              {/* Scale info */}
              <div
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: 12,
                  background: 'rgba(255,255,255,0.95)',
                  borderRadius: 6,
                  padding: '6px 10px',
                  fontSize: 10,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  color: '#f10909ff'
                }}
              >
                Red dot = {store.name}
              </div>

              {/* Pulse animation for marker */}
              <style>{`
                @keyframes pulse {
                  0%, 100% { box-shadow: 0 0 0 6px rgba(231, 76, 60, 0.2), 0 4px 12px rgba(0,0,0,0.2); }
                  50% { box-shadow: 0 0 0 12px rgba(231, 76, 60, 0.1), 0 4px 12px rgba(0,0,0,0.2); }
                }
              `}</style>
            </div>
          </div>
        </div>

        <h4 style={{ color: '#f50404ff', margin: '0 0 12px 0' ,fontSize: '18px', fontWeight: 'bold' }}>Directions to {mall.name}</h4>
        <div className="info-box">
          <ol style={{ color: '#1404f5ff',margin: 0, paddingLeft: 16, fontSize: 16, lineHeight: 1.8, fontWeight: 600 }}>
            <li>Enter through main entrance near parking lot A</li>
            <li>Take the escalator or elevator to {store.floor || '2nd Floor'}</li>
            <li>Head towards {store.section || 'West Wing'} section</li>
            <li>Look for the store sign and entrance</li>
          </ol>
        </div>

        <h4 style={{ color: '#f80505ff', margin: '40px 0 12px 0' }}>Nearby Landmarks</h4>
        <div style={{ display: 'grid', gap: 12 }}>
          {['Escalator A', 'Restrooms', 'Food Court'].map((landmark, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', background: '#f8f9fa', borderRadius: 8, border: '1px solid var(--border)' }}>
              <span>📌</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{landmark} - 2 min walk</span>
            </div>
          ))}
        </div>

        <h4 style={{ color: '#f30606ff', margin: '40px 0 12px 0' }}>Store Hours & Contact</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="info-box">
            <p className="small" style={{ color: '#a303f9ff',fontSize: 20,margin: '0 0 4px 0' }}>Hours</p>
            <p style={{ color: '#060af3ff',margin: 0, fontSize: 20, fontWeight: 600 }}>10:00 AM - 10:00 PM</p>
          </div>
          <div className="info-box">
            <p className="small" style={{ color: '#b406f3ff',fontSize: 20,margin: '0 0 4px 0' }}>Contact</p>
            <p style={{ color: '#0a06f3ff',margin: 0, fontSize: 20, fontWeight: 600 }}>{store.contact || '(555) 123-4567'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectionsMap;
