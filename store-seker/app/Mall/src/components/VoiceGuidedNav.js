import React, { useState, useEffect } from 'react';
import voiceService from '../services/VoiceService';
import ImageWithFallback from './ImageWithFallback';

const VoiceGuidedNav = ({ stores = [], malls = [], onNavigate }) => {
  const [currentStep, setCurrentStep] = useState('selectMall');
  const [selectedMall, setSelectedMall] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  // Auto-narrator on mount and step change
  useEffect(() => {
    if (currentStep === 'selectMall' && !selectedMall) {
      voiceService.promptSelection('mall');
    }
  }, [currentStep, selectedMall]);

  const handleStartVoiceNavigation = () => {
    voiceService.speakSlowly('Welcome to your voice guide. Touch the large cards to select a mall or a store. I will read the information clearly for you.');
  };

  const selectMall = (mall) => {
    setSelectedMall(mall);
    setActiveItem(mall._id);
    const description = mall.description ? ` ${mall.description}` : "";
    voiceService.speakSlowly(`You have selected ${mall.name}.${description} I am now showing you the stores inside.`);
    setTimeout(() => {
      setCurrentStep('selectStore');
      voiceService.promptSelection('store');
      setActiveItem(null);
    }, 1500);
  };

  const selectStore = (store) => {
    setSelectedStore(store);
    setActiveItem(store._id || store.id);
    const description = store.description ? ` ${store.description}` : "";
    voiceService.speakSlowly(`Excellent! You chose ${store.name || "this store"}. ${description} It is located on ${store.floor || "the ground floor"}. Let me show you how to get there.`);
    setTimeout(() => {
      setCurrentStep('directions');
      setActiveItem(null);
    }, 1500);
  };

  const speakDirections = () => {
    if (selectedStore) {
      voiceService.speakDirections(selectedStore);
    }
  };

  const resetNavigation = () => {
    setCurrentStep('selectMall');
    setSelectedMall(null);
    setSelectedStore(null);
    voiceService.speakSlowly('Going back to the main menu. Please select a mall again.');
  };

  if (currentStep === 'selectMall') {
    return (
      <div key="selectMall" style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>🏢 Select a Mall</h2>
          <button onClick={handleStartVoiceNavigation} style={styles.speakBtn}>🔊 Need Help?</button>
        </div>

        <div style={styles.gridContainer}>
          {malls?.map((mall, index) => {
            const imageUrl = mall.image || (mall.images && Array.isArray(mall.images) && mall.images[0]);
            const isActive = activeItem === mall._id || activeItem === mall.id;
            return (
              <div
                key={mall._id || mall.id || `mall-${index}`}
                onClick={() => selectMall(mall)}
                style={{
                  ...styles.card,
                  ...(isActive ? styles.activeCard : {}),
                  border: isActive ? '4px solid var(--primary)' : '2px solid rgba(255,255,255,0.1)'
                }}
              >
                <div style={styles.imageWrapper}>
                  <ImageWithFallback
                    src={imageUrl}
                    alt={mall.name}
                    style={styles.image}
                  />
                  <div style={styles.iconOverlay}>🏬</div>
                </div>
                <div style={styles.cardContent}>
                  <h4 style={styles.mallName}>{mall.name}</h4>
                  <p style={styles.mallDesc}>{mall.description || `Explore the best of ${mall.location}`}</p>
                  <div style={styles.locationBadge}>📍 {mall.location}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (currentStep === 'selectStore') {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button onClick={resetNavigation} style={styles.backBtn}>⬅️ Go Back</button>
          <h2 style={styles.title}>🛍️ Select a Store</h2>
          <button onClick={() => voiceService.speakSlowly('Please touch a store to get directions.')} style={styles.speakBtn}>🔊 Instructions</button>
        </div>

        <div style={styles.gridContainer}>
          {(selectedMall?.stalls || selectedMall?.stores)?.map((store, index) => {
            const isActive = activeItem === (store._id || store.id);
            return (
              <div
                key={store._id || store.id || `store-${index}`}
                onClick={() => selectStore(store)}
                style={{
                  ...styles.card,
                  ...(isActive ? styles.activeCard : {}),
                  border: isActive ? '4px solid var(--secondary)' : '2px solid rgba(255,255,255,0.1)'
                }}
              >
                <div style={styles.imageWrapper}>
                  <ImageWithFallback src={store.image} alt={store.name} style={styles.image} />
                  <div style={styles.iconOverlay}>🛍️</div>
                </div>
                <div style={styles.cardContent}>
                  <h4 style={styles.storeName}>{store.name}</h4>
                  <p style={styles.categoryBadge}>{store.category || 'Shop'}</p>
                  <p style={styles.storeMiniDesc}>{store.description || 'Quality selection and great service.'}</p>
                  <p style={styles.locationText}>🏢 {store.floor || 'Level 1'} - {store.section || 'General'}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (currentStep === 'directions') {
    return (
      <div key="directions" style={styles.container}>
        <div style={styles.header}>
          <button onClick={() => setCurrentStep('selectStore')} style={styles.backBtn}>⬅️ Back to Stores</button>
          <h2 style={styles.title}>📍 Finding {selectedStore?.name}</h2>
          <button onClick={speakDirections} style={styles.speakBtn}>🔊 Listen Again</button>
        </div>

        <div style={styles.directionLayout}>
          <div style={styles.visualGuide}>
            <ImageWithFallback src={selectedStore?.image} alt={selectedStore?.name} style={styles.largeImage} />
            <div style={styles.bigArrowContainer}>
              {selectedStore?.floor?.toLowerCase().includes('top') || selectedStore?.floor?.toLowerCase().includes('3') ? (
                <div style={styles.arrowCard}>
                  <span style={styles.giantEmoji}>⬆️</span>
                  <p>Go Upstairs</p>
                </div>
              ) : selectedStore?.floor?.toLowerCase().includes('ground') || selectedStore?.floor?.toLowerCase().includes('1') ? (
                <div style={styles.arrowCard}>
                  <span style={styles.giantEmoji}>⬇️</span>
                  <p>Ground Floor</p>
                </div>
              ) : (
                <div style={styles.arrowCard}>
                  <span style={styles.giantEmoji}>➡️</span>
                  <p>Follow the Path</p>
                </div>
              )}
            </div>
          </div>

          <div style={styles.infoGrid}>
            <div style={styles.fullInfoBlock}>
              <span style={styles.blockIcon}>📝</span>
              <div style={styles.blockText}>
                <label>ABOUT THIS STORE</label>
                <p style={styles.detailedDirections}>{selectedStore?.description || "A premier destination for quality products and services."}</p>
              </div>
            </div>
            <div style={styles.infoBlock}>
              <span style={styles.blockIcon}>🏢</span>
              <div style={styles.blockText}>
                <label>FLOOR & TIME</label>
                <p>{selectedStore?.floor || "Ground Floor"}</p>
                <small style={styles.timeLabel}>🕒 {selectedStore?.hours || "10 AM - 10 PM"}</small>
              </div>
            </div>
            <div style={styles.infoBlock}>
              <span style={styles.blockIcon}>📍</span>
              <div style={styles.blockText}>
                <label>SECTION</label>
                <p>{selectedStore?.section || "Central Atrium"}</p>
              </div>
            </div>
            <div style={styles.fullInfoBlock}>
              <span style={styles.blockIcon}>🛤️</span>
              <div style={styles.blockText}>
                <label>DIRECTIONS</label>
                <p style={styles.detailedDirections}>{selectedStore?.directions || `Head to the ${selectedStore?.floor || 'Ground floor'} and look for the ${selectedStore?.section || 'main corridor'}.`}</p>
              </div>
            </div>
            <button onClick={speakDirections} style={styles.giantActionBtn}>
              🔊 HEAR DIRECTIONS NOW
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <div style={styles.loadingContainer}><div className="spinner"></div><p>Preparing Voice Guide...</p></div>;
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '100%',
    color: 'white'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '40px',
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '20px 30px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  title: {
    fontSize: '32px',
    fontWeight: '900',
    margin: 0,
    letterSpacing: '-0.5px',
    textShadow: '0 4px 10px rgba(0,0,0,0.3)'
  },
  speakBtn: {
    backgroundColor: 'var(--success)',
    color: 'white',
    border: 'none',
    padding: '15px 25px',
    borderRadius: '16px',
    fontSize: '18px',
    fontWeight: '900',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
    transition: 'transform 0.2s ease'
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.2)',
    padding: '15px 25px',
    borderRadius: '16px',
    fontSize: '18px',
    fontWeight: '900',
    cursor: 'pointer'
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '30px'
  },
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    backdropFilter: 'blur(10px)',
    borderRadius: '28px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    display: 'flex',
    flexDirection: 'column'
  },
  activeCard: {
    transform: 'scale(1.05)',
    boxShadow: '0 0 40px rgba(99, 102, 241, 0.4)',
    background: 'rgba(99, 102, 241, 0.2)'
  },
  imageWrapper: {
    position: 'relative',
    height: '240px',
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  iconOverlay: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(5px)',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    border: '2px solid rgba(255, 255, 255, 0.2)'
  },
  cardContent: {
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  mallName: {
    fontSize: '24px',
    fontWeight: '900',
    margin: 0,
    color: 'white'
  },
  storeName: {
    fontSize: '24px',
    fontWeight: '900',
    margin: 0,
    color: 'white'
  },
  mallDesc: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.7)',
    margin: 0,
    lineHeight: '1.4',
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  locationBadge: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--primary-light)',
    background: 'rgba(99, 102, 241, 0.1)',
    padding: '6px 12px',
    borderRadius: '10px',
    alignSelf: 'flex-start'
  },
  categoryBadge: {
    fontSize: '14px',
    fontWeight: '900',
    color: 'var(--secondary)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: 0
  },
  storeMiniDesc: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.6)',
    margin: '4px 0',
    fontStyle: 'italic'
  },
  locationText: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.7)',
    margin: 0
  },
  directionLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    alignItems: 'start'
  },
  visualGuide: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  },
  largeImage: {
    width: '100%',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '32px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
    border: '2px solid rgba(255,255,255,0.1)'
  },
  bigArrowContainer: {
    background: 'rgba(255,255,255,0.05)',
    padding: '30px',
    borderRadius: '32px',
    border: '1px solid rgba(255,255,255,0.1)',
    textAlign: 'center'
  },
  arrowCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px'
  },
  giantEmoji: {
    fontSize: '120px',
    filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },
  infoBlock: {
    background: 'rgba(255,255,255,0.03)',
    padding: '25px',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  fullInfoBlock: {
    gridColumn: '1 / span 2',
    background: 'rgba(255,255,255,0.03)',
    padding: '25px',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    gap: '20px'
  },
  blockIcon: {
    fontSize: '32px',
    background: 'rgba(255,255,255,0.05)',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '18px'
  },
  blockText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  timeLabel: {
    color: 'var(--success)',
    fontWeight: '700',
    fontSize: '14px'
  },
  detailedDirections: {
    fontSize: '20px',
    lineHeight: '1.6',
    fontWeight: '500',
    color: 'rgba(255,255,255,0.9)'
  },
  giantActionBtn: {
    gridColumn: '1 / span 2',
    backgroundColor: 'var(--primary)',
    color: 'white',
    border: 'none',
    padding: '30px',
    borderRadius: '24px',
    fontSize: '24px',
    fontWeight: '900',
    cursor: 'pointer',
    marginTop: '20px',
    boxShadow: '0 15px 35px rgba(99, 102, 241, 0.3)',
    transition: 'all 0.3s ease'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '400px',
    gap: '20px'
  }
};

export default VoiceGuidedNav;
