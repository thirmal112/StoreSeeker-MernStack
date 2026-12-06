import React, { useState, useRef, useEffect } from 'react';
import DirectionsMap from './DirectionsMap';
import voiceService from '../services/VoiceService';
import geolocationService from '../services/GeolocationService';
import ImageWithFallback from './ImageWithFallback';
import mapsLoader from '../services/GoogleMapsLoader';

const StoreMap = ({ selectedMall, onClose, malls, onSelectMall, addToast }) => {
  const [selectedStore, setSelectedStore] = useState(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [heatmapLayer, setHeatmapLayer] = useState(null);
  const mapRef = useRef(null);

  // Get user location or use default
  const [mallLocation, setMallLocation] = useState({ lat: 40.7128, lng: -74.0060 });

  const stores = selectedMall?.stores || [];

  // Try to get user's real location on mount
  useEffect(() => {
    if (geolocationService.isAvailable()) {
      geolocationService
        .getCurrentLocation()
        .then((location) => {
          setUserLocation(location);
          setMallLocation({ lat: location.lat, lng: location.lng });
          addToast && addToast('📍 Using your real location', 'success');
        })
        .catch((err) => {
          console.log('Using default location:', err.message);
          addToast && addToast('📍 Using default location', 'info');
        });
    }
  }, []);

  useEffect(() => {
    if (selectedMall && !map) {
      // Ensure Google Maps SDK is loaded before initializing the map
      mapsLoader.loadGoogleMaps().then(() => {
        initializeMap();
      }).catch(err => {
        console.warn('Google Maps SDK not loaded:', err && err.message);
        initializeMap(); // fallback to minimal non-SDK rendering
      });
    }
  }, [selectedMall, mallLocation]);

  const initializeMap = () => {
    if (!window.google || !mapRef.current) return;

    const mapInstance = new window.google.maps.Map(mapRef.current, {
      center: mallLocation,
      zoom: 19,
      mapTypeId: window.google.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: 'poi.business',
          stylers: [{ visibility: 'on' }]
        }
      ]
    });

    // Add mall marker
    const mallMarker = new window.google.maps.Marker({
      position: mallLocation,
      map: mapInstance,
      title: selectedMall.name,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
          <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" fill="#e8b923" stroke="white" stroke-width="3"/>
            <text x="20" y="26" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🏬</text>
          </svg>
        `),
        scaledSize: new window.google.maps.Size(40, 40)
      }
    });

    // Add store markers
    const storeMarkers = stores.map((store, index) => {
      const storeLocation = {
        lat: mallLocation.lat + (Math.random() - 0.5) * 0.005,
        lng: mallLocation.lng + (Math.random() - 0.5) * 0.005
      };

      const marker = new window.google.maps.Marker({
        position: storeLocation,
        map: mapInstance,
        title: store.name,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" fill="#1a472a" stroke="white" stroke-width="2"/>
              <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">${store.icon || '🏪'}</text>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(32, 32)
        }
      });

      marker.addListener('click', () => {
        handleStoreSelect(store);
      });

      return marker;
    });

    setMap(mapInstance);
    setMarkers(storeMarkers);
    setIsMapLoading(false);

    // Initialize Heatmap Layer (simulation data)
    if (window.google.maps.visualization) {
      const heatmapPoints = stores.map(s => {
        return {
          location: new window.google.maps.LatLng(
            mallLocation.lat + (Math.random() - 0.5) * 0.006,
            mallLocation.lng + (Math.random() - 0.5) * 0.006
          ),
          weight: Math.random() * 10
        };
      });

      const heatmap = new window.google.maps.visualization.HeatmapLayer({
        data: heatmapPoints,
        map: null,
        radius: 40,
        opacity: 0.6
      });
      setHeatmapLayer(heatmap);
    }
  };

  const toggleHeatmap = () => {
    if (!heatmapLayer) return;
    const newState = !showHeatmap;
    setShowHeatmap(newState);
    heatmapLayer.setMap(newState ? map : null);

    if (newState && addToast) {
      addToast('🔥 Live Crowd Heatmap Enabled', 'info');
    }
  };

  const handleStoreSelect = (store) => {
    voiceService.speak(`Selected ${store.name}`, { rate: 1 });
    if (addToast) {
      addToast(`Selected ${store.name}`, 'info');
    }
    setSelectedStore(store);
  };

  const handleCloseDirections = () => {
    setSelectedStore(null);
  };

  // Get all stores from all malls, deduplicated by name
  const allStores = malls.flatMap(mall => mall.stores || []);
  const uniqueStores = allStores.filter((store, index, self) =>
    index === self.findIndex(s => s.name === store.name)
  );

  if (!selectedMall) {
    return (
      <div className="container">
        <div className="center">
          <div className="card" style={{ width: '100%', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="logo">🗺️</div>
                <div>
                  <h1 className="title" style={{ margin: '0 0 4px 0' }}>All Stores</h1>
                  <p className="subtitle" style={{ margin: 0 }}>Browse all available stores</p>
                </div>
              </div>
              <button
                className="ghost"
                onClick={onClose}
                style={{ width: 'auto', padding: '8px 12px', fontSize: 13 }}
              >
                ✕ Close
              </button>
            </div>
          </div>

          <div style={{ width: '100%', marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#7f8c8d', marginBottom: 12 }}>ALL STORES ({uniqueStores.length})</p>
            {uniqueStores.length > 0 ? (
              <div className="mall-grid">
                {uniqueStores.map((store, index) => (
                  <button
                    key={store._id || index}
                    onClick={() => handleStoreSelect(store)}
                    className="mall-button fade-in"
                    style={{
                      textAlign: 'center',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '120px'
                    }}
                  >
                    <ImageWithFallback
                      src={store.image}
                      alt={store.name}
                      style={{ width: 60, height: 40, borderRadius: 8, marginBottom: 8 }}
                    />
                    <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 14 }}>{store.name}</div>
                    <div style={{ fontSize: 12, opacity: 0.9 }}>
                      {store.category || 'Store'}
                    </div>
                    <div style={{ fontSize: 11, opacity: 0.8, marginTop: 6 }}>
                      Floor {store.floor || '1'}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: 32 }}>
                <p style={{ fontSize: 28, margin: '0 0 8px 0' }}>🏪</p>
                <p style={{ color: '#7f8c8d', margin: 0 }}>No stores available at the moment</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="center">
        <div className="card" style={{ width: '100%', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="logo">🗺️</div>
              <div>
                <h1 className="title" style={{ margin: '0 0 4px 0' }}>Store Map</h1>
                <p className="subtitle" style={{ margin: 0 }}>{selectedMall.name} - {stores.length} stores</p>
              </div>
            </div>
            <button
              className="ghost"
              onClick={onClose}
              style={{ width: 'auto', padding: '8px 12px', fontSize: 13 }}
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Interactive Map Section */}
        <div style={{ width: '100%', marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#7f8c8d', margin: 0 }}>INTERACTIVE MALL MAP</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className={`btn btn-sm rounded-pill px-3 py-1 transition-all ${showHeatmap ? 'btn-danger shadow' : 'btn-outline-secondary'}`}
                onClick={toggleHeatmap}
                style={{ fontSize: 12, fontWeight: 700, border: showHeatmap ? 'none' : '1px solid #ccc' }}
              >
                {showHeatmap ? '🔥 Heatmap ON' : '📈 Show Density'}
              </button>
              <button
                className="ghost"
                onClick={() => map && map.setZoom(20)}
                style={{ fontSize: 12, padding: '4px 8px' }}
              >
                🔍 Zoom In
              </button>
              <button
                className="ghost"
                onClick={() => map && map.setZoom(18)}
                style={{ fontSize: 12, padding: '4px 8px' }}
              >
                🔎 Zoom Out
              </button>
            </div>
          </div>

          <div
            ref={mapRef}
            style={{
              width: '100%',
              height: 300,
              borderRadius: 8,
              border: '1px solid #ddd',
              background: isMapLoading ? '#f8f9fa' : 'white',
              marginBottom: 16
            }}
          >
            {isMapLoading && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                flexDirection: 'column'
              }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🗺️</div>
                <div style={{ color: '#7f8c8d' }}>Loading Interactive Map...</div>
              </div>
            )}
          </div>
        </div>

        <div style={{ width: '100%', marginBottom: 20 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#7f8c8d', marginBottom: 12 }}>TAP ON AN ICON TO SELECT A STORE</p>
          {stores.length > 0 ? (
            <div className="mall-grid">
              {stores.map((store, index) => (
                <button
                  key={store._id || index}
                  onClick={() => handleStoreSelect(store)}
                  className="mall-button fade-in"
                  style={{
                    textAlign: 'center',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '120px'
                  }}
                >
                  <ImageWithFallback
                    src={store.image}
                    alt={store.name}
                    style={{ width: 60, height: 40, borderRadius: 8, marginBottom: 8 }}
                  />
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 14 }}>{store.name}</div>
                  <div style={{ fontSize: 12, opacity: 0.9 }}>
                    {store.category || 'Store'}
                  </div>
                  <div style={{ fontSize: 11, opacity: 0.8, marginTop: 6 }}>
                    Floor {store.floor || '1'}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              <p style={{ fontSize: 28, margin: '0 0 8px 0' }}>🏪</p>
              <p style={{ color: '#7f8c8d', margin: 0 }}>No stores available in this mall</p>
            </div>
          )}
        </div>
      </div>

      {selectedStore && (
        <DirectionsMap
          store={selectedStore}
          mall={selectedMall}
          onClose={handleCloseDirections}
        />
      )}
    </div>
  );
};

export default StoreMap;
