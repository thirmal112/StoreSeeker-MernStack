import React from 'react';
import voiceService from '../services/VoiceService';

const MenuDrawer = ({ isOpen, onClose, user, onLogout, onNavigate }) => {
  const menuItems = [
    { id: 'home', icon: '🏠', label: 'Home', action: () => onNavigate('home') },
    { id: 'offers', icon: '🎉', label: 'Latest Offers', action: () => onNavigate('offers') },
    { id: 'recommendations', icon: '✨', label: 'Recommendations', action: () => onNavigate('recommendations') },
    { id: 'user-analysis', icon: '📊', label: 'User Analysis', action: () => onNavigate('user-analysis') },
    { id: 'stores', icon: '🏪', label: 'Store Map', action: () => onNavigate('stores') },
    { id: 'events', icon: '📅', label: 'Events & Tickets', action: () => onNavigate('events') },
    { id: 'rewards', icon: '🏆', label: 'Rewards', action: () => onNavigate('rewards') },
    { id: 'community', icon: '👥', label: 'Community', action: () => onNavigate('community') },
    { id: 'food-court', icon: '🍔', label: 'Food Court', action: () => onNavigate('food-court') },
    { id: 'concierge', icon: '🛎️', label: 'Concierge', action: () => onNavigate('concierge') },
    { id: 'planner', icon: '📝', label: 'My Plan', action: () => onNavigate('planner') },
    { id: 'ar-view', icon: '🕶️', label: 'AR Experience', action: () => onNavigate('ar-view') },
    { id: 'wishlist', icon: '❤️', label: 'Wishlist', action: () => onNavigate('wishlist') },
  ];

  const handleMenuClick = (item) => {
    voiceService.speak(`Opening ${item.label}`, { rate: 1 });
    item.action();
    onClose();
  };

  const handleLogout = () => {
    voiceService.speak('Logging out', { rate: 1 });
    onLogout();
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 999,
            animation: 'fadeIn 0.3s ease'
          }}
        />
      )}

      {/* Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '280px',
          height: '100vh',
          backgroundColor: 'white',
          boxShadow: isOpen ? '2px 0 10px rgba(0,0,0,0.2)' : 'none',
          zIndex: 1000,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Header */}
        <div style={{
          backgroundColor: '#1a472a',
          color: 'white',
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>🛍️ Mall Guide</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: 12, opacity: 0.9 }}>Menu</p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 20,
              cursor: 'pointer',
              color: 'white',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ✕
          </button>
        </div>

        {/* User Profile Section */}
        <div style={{
          padding: '15px 20px',
          backgroundColor: '#f9f9f9',
          borderBottom: '1px solid #e0e0e0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 45,
              height: 45,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1a472a, #2d6a42)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: 18
            }}>
              {user?.[0]?.toUpperCase() || 'G'}
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 13, color: '#1a472a' }}>
                {user || 'Guest User'}
              </p>
              <p style={{ margin: '4px 0 0 0', fontSize: 11, color: '#666' }}>
                Premium Member
              </p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              style={{
                width: '100%',
                padding: '14px 20px',
                border: 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 15,
                fontSize: 14,
                fontWeight: 500,
                color: '#333',
                borderBottom: '1px solid #f0f0f0',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#f0f8ff';
                e.currentTarget.style.borderLeft = '4px solid #e8b923';
                e.currentTarget.style.paddingLeft = '16px';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderLeft = 'none';
                e.currentTarget.style.paddingLeft = '20px';
              }}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          borderTop: '1px solid #e0e0e0',
          padding: '15px 20px',
          backgroundColor: '#f9f9f9'
        }}>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#FF4757',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: 13,
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#FF3838'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#FF4757'}
          >
            🚪 Logout
          </button>

          {/* App Info */}
          <div style={{
            marginTop: 15,
            padding: '10px',
            backgroundColor: 'white',
            borderRadius: 8,
            fontSize: 11,
            color: '#666',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0' }}>
              <strong>Mall Guide</strong>
            </p>
            <p style={{ margin: '0 0 4px 0' }}>v1.5.0 • Build 2024.11</p>
            <p style={{ margin: 0 }}>© 2024 All Rights Reserved</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuDrawer;
