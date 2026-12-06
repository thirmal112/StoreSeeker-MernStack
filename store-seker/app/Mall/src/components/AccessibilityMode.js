import React, { useState, useEffect, useCallback } from 'react';
import voiceService from '../services/VoiceService';

// Standard Accessibility Texts
const accessibilityTexts = {
  en: {
    welcome: 'Welcome. I am your assistant. What would you like to do? Tap a big button.',
    select_mall: 'Please select a mall to enter.',
    mall_selected: 'You selected {0}. What do you want to find here?',
    finding_stores: 'Here are the {0} stores. Tap one to hear more.',
    store_selected: '{0}. This is a {1} place. Do you want to go there or shop item?',
    navigating: 'Starting navigation to {0}. It is on {1}. {2}',
    item_added: 'Added {0} to your cart. Total price {1}.',
    help_msg: 'Calling for assistance. Please wait.',
    bathroom_find: 'Finding nearest restroom.',
    food_find: 'Showing food courts.',
    exit_mode: 'Exiting accessibility mode.',
    headers: {
      home: '🏠 HOME',
      malls: '🏬 MALLS',
      stores: '🏪 STORES',
      items: '🍎 ITEMS',
      nav: '📍 GUIDANCE'
    }
  },
  // Add other languages as needed
};

const AccessibilityMode = ({ malls = [], onClose, onAddToCart, language = 'en' }) => {
  const [view, setView] = useState('LANDING'); // LANDING, MALLS, DASHBOARD, STORES, ITEMS, NAVIGATION
  const [selectedMall, setSelectedMall] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [filterCategory, setFilterCategory] = useState(null); // 'Food', 'Toilet', etc.

  const getText = useCallback((key, ...args) => {
    let text = accessibilityTexts['en'][key] || key;
    args.forEach((arg, index) => {
      text = text.replace(`{${index}}`, arg);
    });
    return text;
  }, []);

  const speak = (text) => {
    if (voiceService && voiceService.speak) {
      voiceService.speak(text);
    }
  };

  // Initial Welcome
  useEffect(() => {
    speak(getText('welcome'));
  }, [getText]);

  // Handlers
  const handleMallSelect = (mall) => {
    setSelectedMall(mall);
    setView('DASHBOARD');
    speak(getText('mall_selected', mall.name));
  };

  const handleQuickAction = (action) => {
    if (!selectedMall) {
      speak('Please select a mall first.');
      setView('MALLS');
      return;
    }

    if (action === 'RESTROOM') {
      speak(getText('bathroom_find'));
      // In a real app, this would route to the nearest restroom
      alert("🚻 Navigating to nearest Restroom...");
    } else if (action === 'FOOD') {
      setFilterCategory('Food');
      setView('STORES');
      speak(getText('food_find'));
    } else if (action === 'HELP') {
      speak(getText('help_msg'));
      alert("🚨 Help Request Sent! Staff is on the way.");
    } else if (action === 'SHOP') {
      setFilterCategory(null);
      setView('STORES');
      speak('Showing all stores.');
    }
  };

  const handleStoreSelect = (store) => {
    setSelectedStore(store);
    speak(getText('store_selected', store.name, store.category));
  };

  const handleNavigation = () => {
    if (selectedStore) {
      speak(getText('navigating', selectedStore.name, selectedStore.floor, selectedStore.directions));
      setView('NAVIGATION');
    }
  };

  const handleShopItems = () => {
    setView('ITEMS');
    speak(`Showing items for ${selectedStore.name}`);
  }

  // Render Helpers
  const BigButton = ({ icon, label, onClick, color = '#2c3e50', subLabel }) => (
    <button
      onClick={onClick}
      style={{
        ...styles.bigButton,
        backgroundColor: color || '#2c3e50',
      }}
      onMouseEnter={() => speak(label)}
    >
      <div style={styles.icon}>{icon}</div>
      <div style={styles.label}>{label}</div>
      {subLabel && <div style={styles.subLabel}>{subLabel}</div>}
    </button>
  );

  // VIEWS
  const renderLanding = () => (
    <div style={styles.gridContainer}>
      <BigButton icon="🏬" label="ENTER MALL" onClick={() => setView('MALLS')} color="#27ae60" />
      <BigButton icon="❓" label="HELP ME" onClick={() => handleQuickAction('HELP')} color="#c0392b" />
    </div>
  );

  const renderMalls = () => (
    <div style={styles.gridContainer}>
      {malls.map(mall => (
        <BigButton
          key={mall.id || mall._id}
          icon="🏬"
          label={mall.name}
          subLabel={mall.location}
          onClick={() => handleMallSelect(mall)}
          color="#2980b9"
        />
      ))}
    </div>
  );

  const renderDashboard = () => (
    <div style={styles.gridContainer}>
      <BigButton icon="🛍️" label="SHOPPING" onClick={() => handleQuickAction('SHOP')} color="#8e44ad" />
      <BigButton icon="🍔" label="FOOD" onClick={() => handleQuickAction('FOOD')} color="#e67e22" />
      <BigButton icon="🚻" label="TOILET" onClick={() => handleQuickAction('RESTROOM')} color="#3498db" />
      <BigButton icon="📍" label="GUIDE ME" onClick={() => setView('STORES')} color="#d35400" />
    </div>
  );

  const renderStores = () => {
    const stores = selectedMall ? (selectedMall.stores || selectedMall.stalls || []) : [];
    const filtered = filterCategory
      ? stores.filter(s => (s.category || '').includes(filterCategory) || (s.section || '').includes(filterCategory))
      : stores;

    if (selectedStore) {
      return (
        <div style={styles.splitView}>
          <div style={styles.infoPanel}>
            <h1>{selectedStore.name}</h1>
            <div style={{ fontSize: 60 }}>{selectedStore.category === 'Food' ? '🍔' : '🏪'}</div>
            <p>{selectedStore.description}</p>
          </div>
          <div style={styles.actionPanel}>
            <BigButton icon="🚶" label="TAKE ME THERE" onClick={handleNavigation} color="#27ae60" />
            <BigButton icon="🛒" label="SHOP ITEMS" onClick={handleShopItems} color="#f39c12" />
            <BigButton icon="❌" label="BACK" onClick={() => setSelectedStore(null)} color="#7f8c8d" />
          </div>
        </div>
      )
    }

    return (
      <div style={styles.gridContainer}>
        {filtered.map(store => (
          <BigButton
            key={store.id}
            icon={store.category === 'Food' ? '🍔' : '👕'}
            label={store.name}
            subLabel={store.floor}
            onClick={() => handleStoreSelect(store)}
            color="#34495e"
          />
        ))}
        {filtered.length === 0 && <div style={styles.message}>No places found.</div>}
      </div>
    );
  };

  const renderItems = () => (
    <div style={styles.gridContainer}>
      {selectedStore.items && selectedStore.items.map((item, idx) => (
        <BigButton
          key={idx}
          icon={item.icon || '📦'}
          label={item.name}
          subLabel={item.cost}
          onClick={() => {
            speak(getText('item_added', item.name, item.cost));
            if (onAddToCart) onAddToCart(item);
          }}
          color="#16a085"
        />
      ))}
      {(!selectedStore.items || selectedStore.items.length === 0) && <div style={styles.message}>No items here.</div>}
    </div>
  )

  const renderNavigation = () => {
    // Determine arrow direction based on mapX/Y roughly
    // Center is 0.5, 0.5. 
    // We can just simluate an arrow for now based on floor
    let arrow = '⬆️';
    let instruction = "Go Straight";

    if (selectedStore.floor.includes('2nd') || selectedStore.floor.includes('3rd')) {
      arrow = '🛗';
      instruction = "Take Elevator Up";
    } else if (selectedStore.mapX < 0.4) {
      arrow = '⬅️';
      instruction = "Turn Left";
    } else if (selectedStore.mapX > 0.6) {
      arrow = '➡️';
      instruction = "Turn Right";
    }

    return (
      <div style={{ ...styles.centerContainer, background: '#2c3e50', color: 'white' }}>
        <div style={{ fontSize: 150, animation: 'pulse 1s infinite' }}>{arrow}</div>
        <h1 style={{ fontSize: 60, margin: '20px 0' }}>{instruction}</h1>
        <h2 style={{ color: '#f1c40f' }}>{selectedStore.floor}</h2>
        <p style={{ fontSize: 24, maxWidth: '600px', margin: '20px auto' }}>{selectedStore.directions}</p>
        <BigButton icon="🛑" label="STOP NAVIGATION" onClick={() => { setView('DASHBOARD'); setSelectedStore(null); }} color="#c0392b" />
      </div>
    )
  }

  return (
    <div style={styles.mainWrapper}>
      {/* Heavy Header */}
      <div style={styles.topBar}>
        <button style={styles.navButton} onClick={() => {
          if (view === 'LANDING') onClose();
          else if (view === 'MALLS') setView('LANDING');
          else if (view === 'DASHBOARD') setView('MALLS');
          else if (view === 'STORES') { setSelectedStore(null); setView('DASHBOARD'); }
          else if (view === 'ITEMS') setView('STORES');
          else if (view === 'NAVIGATION') setView('STORES');
          else setView('DASHBOARD');
        }}>
          ⬅️ BACK
        </button>
        <div style={styles.topTitle}>
          {accessibilityTexts.en.headers[view.toLowerCase()] || 'ASSISTANT'}
        </div>
        <button style={styles.navButton} onClick={onClose}>❌ EXIT</button>
      </div>

      {/* Content */}
      <div style={styles.contentArea}>
        {view === 'LANDING' && renderLanding()}
        {view === 'MALLS' && renderMalls()}
        {view === 'DASHBOARD' && renderDashboard()}
        {view === 'STORES' && renderStores()}
        {view === 'ITEMS' && renderItems()}
        {view === 'NAVIGATION' && renderNavigation()}
      </div>
    </div>
  );
};

const styles = {
  mainWrapper: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#ecf0f1',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'sans-serif'
  },
  topBar: {
    height: '100px',
    backgroundColor: '#2c3e50',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
  },
  navButton: {
    padding: '15px 30px',
    fontSize: '24px',
    fontWeight: 'bold',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer'
  },
  topTitle: {
    color: 'white',
    fontSize: '32px',
    fontWeight: '900',
    letterSpacing: '2px'
  },
  contentArea: {
    flex: 1,
    padding: '20px',
    overflowY: 'auto'
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  centerContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    textAlign: 'center'
  },
  bigButton: {
    border: 'none',
    borderRadius: '20px',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'white',
    boxShadow: '0 8px 0 rgba(0,0,0,0.2), 0 15px 20px rgba(0,0,0,0.2)',
    transition: 'transform 0.1s, box-shadow 0.1s',
    minHeight: '250px'
  },
  icon: {
    fontSize: '80px',
    marginBottom: '20px'
  },
  label: {
    fontSize: '32px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'center'
  },
  subLabel: {
    fontSize: '20px',
    opacity: 0.9,
    marginTop: '10px'
  },
  message: {
    fontSize: 32,
    textAlign: 'center',
    marginTop: 50,
    color: '#7f8c8d'
  },
  splitView: {
    display: 'flex',
    gap: 30,
    height: '100%',
    padding: 20
  },
  infoPanel: {
    flex: 1,
    background: 'white',
    borderRadius: 20,
    padding: 40,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  actionPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    justifyContent: 'center'
  }
};

export default AccessibilityMode;
