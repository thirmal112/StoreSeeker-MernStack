import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Login from './components/Login';
import Storeseeker from './components/StoreseekerNew';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import LoadingSpinner from './components/LoadingSpinner';
import { ToastContainer } from './components/Toast';
import AccessibilityMode from './components/AccessibilityMode';
import VoiceGuidedNav from './components/VoiceGuidedNav';
import Settings from './components/Settings';
import Help from './components/Help';
import Offers from './components/Offers';
import Wishlist from './components/Wishlist';
import UserAnalysis from './components/UserAnalysis';
import { RecommendationsSection } from './components/RecommendationSystem';
import Events from './components/Events';
import Rewards from './components/Rewards';
import Community from './components/Community';
import FoodCourt from './components/FoodCourt';
import Concierge from './components/Concierge';
import Planner from './components/Planner';
import ARView from './components/ARView';
import Notifications from './components/Notifications';
import MallManagement from './components/MallManagement';
import logo from './logo.svg';
import './App.css';

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedMall, setSelectedMall] = useState(null);
  const [malls, setMalls] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState('Guest');
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [showAccessibilityMode, setShowAccessibilityMode] = useState(false);
  const [showVoiceNav, setShowVoiceNav] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'offer', message: 'Special 20% off at Nike Store!', time: '2 mins ago', read: false },
    { id: 2, type: 'alert', message: 'High crowd density detected at Central Mall.', time: '1 hour ago', read: false },
    { id: 3, type: 'info', message: 'Welcome to StoreSeeker Intelligence Hub!', time: 'Yesterday', read: true }
  ]);
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState('en');
  const [highContrast, setHighContrast] = useState(false);
  const [userId, setUserId] = useState(null);
  const [crowdDensity, setCrowdDensity] = useState('Low');
  const [shoppingBudget, setShoppingBudget] = useState(500);
  const [searchQuery, setSearchQuery] = useState('');
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (selectedMall) {
      axios.post('http://localhost:5000/api/interactions', {
        userId: userId,
        type: 'view_mall',
        targetId: selectedMall._id,
        category: selectedMall.stalls?.[0]?.category || 'General' // Using a sample category from the mall
      }).catch(err => console.error('Failed to log interaction:', err));
    }
  }, [selectedMall, userId]);

  useEffect(() => {
    const socket = require('socket.io-client')('http://localhost:5000');
    socket.on('crowdUpdate', (data) => {
      if (data.mallId === selectedMall?._id) {
        setCrowdDensity(data.density);
      }
    });
    return () => socket.disconnect();
  }, [selectedMall]);


  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      axios.get('http://localhost:5000/api/malls')
        .then(response => {
          const data = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
              ? response.data.data
              : [];
          setMalls(data);
          console.log('Malls loaded:', data);
          setError(null);
        })
        .catch(error => {
          console.error('Error fetching malls:', error);
          setError('Unable to load malls. Please check your connection.');
        })
        .finally(() => {
          setLoading(false);
        });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const addToast = (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9) + Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500); // Slightly longer than the component's internal timer
  };

  const addNotification = (message, type = 'info') => {
    const newNotif = {
      id: Date.now(),
      type,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const validateCredentials = (username, password) => {
    const usernameRegex = /^[a-zA-Z0-9._@+-]{3,}$/;
    const passwordRegex = /^.{4,}$/;
    return usernameRegex.test(username) && passwordRegex.test(password);
  };

  const handleLogin = async (username, password) => {
    if (!validateCredentials(username, password)) {
      addToast('Invalid username or password format', 'error');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/users/login', {
        username,
        password,
      });

      if (res.data?.success && res.data.user) {
        setLoggedIn(true);
        setCurrentUser(res.data.user.username);
        setUserId(res.data.user._id);
        setUserData(res.data.user);
        addToast(`Login successful! Role: ${res.data.user.role || 'User'}`, 'success');
      } else {
        alert(res.data?.message || 'Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleSignup = async (username, password, role) => {
    if (!validateCredentials(username, password)) {
      addToast('Invalid username or password format', 'error');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/users/signup', {
        username,
        password,
        email: `${username} @example.com`,
        firstName: username,
        lastName: 'User',
        phone: '',
        address: {},
        dateOfBirth: null,
        gender: 'Other',
        role: role || 'user'
      });

      if (res.data?.success) {
        addToast('Signup successful! Please login.', 'success');
        window.alert('Signup successful! Please login.');
      } else {
        const errorMsg = res.data?.message || 'Signup failed';
        alert(errorMsg);
      }
    } catch (error) {
      console.error('Signup error:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Signup failed. Please try again.';
      alert(errorMsg);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setSelectedMall(null);
    setCurrentUser('Guest');
    setUserId(null);
    setUserData(null);
    setCartItems([]);
    setWishlistItems([]);
    setCurrentPage('home');
  };

  const handleUpdateUser = async (updatedFields) => {
    if (!userId) return;
    try {
      const res = await axios.put(`http://localhost:5000/api/users/${userId}`, updatedFields);
      if (res.data?.success) {
        setUserData(res.data.user);
        setCurrentUser(res.data.user.username);
        addToast('Profile updated successfully!', 'success');
        addNotification('Your profile and preferences have been updated.', 'info');
        return true;
      }
    } catch (error) {
      console.error('Update user error:', error);
      addToast('Failed to update profile', 'error');
      return false;
    }
  };

  const handleAddToCart = async (item) => {
    const existingItem = cartItems.find(
      ci => ci.name === item.name && ci.storeName === item.storeName
    );

    const itemId = existingItem?.itemId || item.itemId || item._id || Date.now().toString();

    if (existingItem) {
      setCartItems(cartItems.map(ci =>
        ci === existingItem
          ? { ...ci, quantity: ci.quantity + 1 }
          : ci
      ));
      addNotification(`Updated quantity of ${item.name} in cart`, 'cart');
      alert(`${item.name} quantity updated!`);
    } else {
      setCartItems([...cartItems, { ...item, itemId, quantity: 1 }]);
      addNotification(`${item.name} added to your cart`, 'cart');
      alert(`✓ ${item.name} added to cart!`);
    }

    if (userId) {
      try {
        await axios.post(`http://localhost:5000/api/cart/${userId}/add`, {
          itemId,
          name: item.name,
          cost: item.cost,
          quantity: 1,
          image: item.image || '',
          description: item.description || '',
        });
      } catch (err) {
        console.error('Error saving cart item:', err);
      }
    }
  };

  const handleAddToWishlist = async (item) => {
    const exists = wishlistItems.some(
      w => w.name === item.name && w.storeName === item.storeName
    );

    if (exists) {
      alert(`${item.name} is already in your wishlist.`);
      return;
    }

    setWishlistItems(prev => [...prev, item]);
    addNotification(`${item.name} added to your wishlist`, 'wishlist');
    alert(`❤️ ${item.name} saved to wishlist`);

    if (userId) {
      try {
        const itemId = item.itemId || item._id || Date.now().toString();
        await axios.post(`http://localhost:5000/api/wishlist/${userId}/add`, {
          itemId,
          name: item.name,
          cost: item.cost,
          image: item.image || '',
          description: item.description || '',
        });
      } catch (err) {
        console.error('Error saving wishlist item:', err);
      }
    }
  };

  const handleRemoveFromWishlist = (index) => {
    const item = wishlistItems[index];
    setWishlistItems(prev => prev.filter((_, i) => i !== index));
    if (item) {
      alert(`Removed ${item.name} from wishlist`);
    }
  };

  const handleRemoveFromCart = (idx, action) => {
    const item = cartItems[idx];
    if (action === 'remove') {
      setCartItems(cartItems.filter((_, i) => i !== idx));
      if (item) alert(`Removed ${item.name} from cart`);
    } else if (action === 'decrease') {
      setCartItems(cartItems.map((item, i) =>
        i === idx && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0));
      if (item) alert(`Decreased ${item.name} quantity`);
    } else if (action === 'increase') {
      setCartItems(cartItems.map((item, i) =>
        i === idx
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      if (item) alert(`Increased ${item.name} quantity`);
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
    alert('Cart cleared');
  };

  const handleCompleteOrder = async (order) => {
    if (userId) {
      try {
        await axios.post(`http://localhost:5000/api/orders/${userId}`, {
          items: order.items || cartItems,
          totalAmount: order.total || 0,
          shippingAddress: order.address
            ? `${order.address}, ${order.city || ''} ${order.zipcode || ''}`
            : '',
          paymentMethod: order.paymentMethod || 'card',
        });
      } catch (err) {
        console.error('Error saving order:', err);
      }
    }

    setOrderHistory([...orderHistory, order]);
    setCurrentOrder(order);
    setCartItems([]);
    setShowCheckout(false);
    addNotification('Order placed successfully! Check your email for details.', 'booking');
    alert('✨ Order completed successfully!');
  };

  const handleContinueShopping = () => {
    setCurrentOrder(null);
    setSelectedMall(null);
    setCurrentPage('home');
  };

  const refreshUserData = useCallback(async () => {
    if (!userId) return;
    try {
      const userRes = await axios.get(`http://localhost:5000/api/users/${userId}`);
      const user = userRes.data;
      setUserData(user);

      const cartRes = await axios.get(`http://localhost:5000/api/cart/${userId}`);
      setCartItems(cartRes.data?.items || []);

      const wlRes = await axios.get(`http://localhost:5000/api/wishlist/${userId}`);
      setWishlistItems(wlRes.data?.items || []);
    } catch (err) {
      console.error('Error refreshing user data:', err);
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const loadUserData = async () => {
      await refreshUserData();
    };

    loadUserData();
  }, [userId, refreshUserData]);

  const renderDashboardContent = () => {
    // Global views take precedence if explicitly selected
    const globalPages = ['wishlist', 'offers', 'analytics', 'recommendations', 'help', 'rewards', 'mall-management'];
    if (globalPages.includes(currentPage) && !selectedMall) {
      // Allow switch statement below to handle these
    } else if (selectedMall) {
      switch (currentPage) {
        case 'events': return <Events userId={userId} mallId={selectedMall._id} onAddNotification={addNotification} />;
        case 'food-court': return <FoodCourt mallId={selectedMall._id} onAddNotification={addNotification} />;
        case 'concierge': return <Concierge userId={userId} mallId={selectedMall._id} mallName={selectedMall.name} budget={shoppingBudget} />;
        case 'ar-view': return <ARView mallId={selectedMall._id} onAddToCart={handleAddToCart} userData={userData} cartItems={cartItems} wishlistItems={wishlistItems} onBack={() => setCurrentPage('home')} onRefreshUser={refreshUserData} />;
        case 'planner': return <Planner mallId={selectedMall._id} />;
        case 'community': return <Community username={currentUser} mallId={selectedMall._id} />;
        default:
          return (
            <Storeseeker
              mall={selectedMall}
              userId={userId}
              onBack={() => { setSelectedMall(null); setCurrentPage('home'); }}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
            />
          );
      }
    }

    if (showVoiceNav) {
      return (
        <div className="fade-in">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20 }}>
            <button className="btn-ghost" onClick={() => setShowVoiceNav(false)} style={{ marginRight: 15 }}>← Back</button>
            <h2 style={{ margin: 0 }}>Voice Guided Navigation</h2>
          </div>
          <VoiceGuidedNav
            malls={malls}
            stores={[]}
            onNavigate={() => { }}
          />
        </div>
      )
    }

    if (showCart) {
      return (
        <div className="fade-in">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20 }}>
            <button className="btn-ghost" onClick={() => setShowCart(false)} style={{ marginRight: 15 }}>← Back</button>
            <h2 style={{ margin: 0 }}>Your Cart</h2>
          </div>
          <Cart
            items={cartItems}
            onRemove={handleRemoveFromCart}
            onClear={handleClearCart}
            onBack={() => setShowCart(false)}
            budget={shoppingBudget}
            onCheckout={() => {
              setShowCart(false);
              setShowCheckout(true);
            }}
          />
        </div>
      );
    }

    if (showCheckout) {
      return (
        <div className="fade-in">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20 }}>
            <button className="btn-ghost" onClick={() => setShowCheckout(false)} style={{ marginRight: 15 }}>← Back</button>
            <h2 style={{ margin: 0 }}>Checkout</h2>
          </div>
          <Checkout
            cartItems={cartItems}
            totalAmount={cartItems.reduce((total, item) => total + parseFloat(item.cost.replace(/[^0-9.]/g, '')), 0)}
            onComplete={handleCompleteOrder}
            onBack={() => setShowCheckout(false)}
          />
        </div>
      )
    }

    if (currentOrder) {
      return (
        <OrderConfirmation
          order={currentOrder}
          onContinueShopping={handleContinueShopping}
          onViewOrders={() => alert(`Orders: ${orderHistory.length} completed purchases`)}
        />
      );
    }

    switch (currentPage) {
      case 'wishlist':
        return (
          <Wishlist
            wishlistItems={wishlistItems}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onClose={() => setCurrentPage('home')}
            onAddToCart={handleAddToCart}
          />
        );
      case 'offers':
        return <Offers onShowToast={addToast} userId={userId} />;
      case 'analytics':
        return <UserAnalysis userId={userId} role={userData?.role} />;
      case 'mall-management':
        return <MallManagement userId={userId} onShowToast={addToast} />;
      case 'recommendations':
        return (
          <RecommendationsSection
            onSelectMall={setSelectedMall}
            onShowToast={addToast}
            currentUser={currentUser}
            userId={userId}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            budget={shoppingBudget}
          />
        );
      case 'help':
        return <Help onClose={() => setCurrentPage('home')} onOpenChat={() => setCurrentPage('concierge')} />;
      case 'events':
        return <Events userId={userId} />;
      case 'rewards':
        return <Rewards userId={userId} userData={userData} addNotification={addNotification} onRefreshUser={refreshUserData} />;
      case 'community':
        return <Community username={currentUser} />;
      case 'food-court':
        return <FoodCourt />;
      case 'concierge':
        return <Concierge userId={userId} budget={shoppingBudget} />;
      case 'planner':
        return <Planner />;
      case 'ar-view':
        return <ARView onBack={() => setCurrentPage('home')} onAddToCart={handleAddToCart} userData={userData} cartItems={cartItems} wishlistItems={wishlistItems} onRefreshUser={refreshUserData} />;
      default:
        // Home Page Content
        return (
          <div className="fade-in">
            <div className="hero-banner">
              <div className="hero-text">
                <h1>Discover Your Favorite Malls</h1>
                <p>Explore stores, find products, and navigate indoors with ease.</p>
              </div>
            </div>

            <div className="section-header">
              <h2 className="section-title">Available Malls ({malls.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())).length})</h2>
              <span className="view-all-link">View All</span>
            </div>

            {loading ? (
              <LoadingSpinner message="Loading malls..." />
            ) : error ? (
              <div style={{ color: '#ff6b6b' }}>
                <h3>Unable to load malls</h3>
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>Retry</button>
              </div>
            ) : (
              <div className="modern-grid" style={{ gap: '30px', padding: '20px 0' }}>
                {malls
                  .filter(mall => mall.name.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((mall, index) => (
                    <div
                      key={mall._id || index}
                      onClick={() => setSelectedMall(mall)}
                      className="modern-card"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer'
                      }}
                    >
                      <div className="card-image-wrapper" style={{ height: '220px', position: 'relative' }}>
                        <img
                          src={mall.image || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=500'}
                          alt={mall.name}
                          className="card-image"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800' }}
                        />
                        <div className="card-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                          <span className="status-badge" style={{ background: 'var(--success)', fontSize: '0.7rem', fontWeight: 800 }}>OPEN NOW</span>
                        </div>
                      </div>

                      <div className="card-content-area" style={{ padding: '24px' }}>
                        <h3 className="card-title" style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '12px' }}>{mall.name}</h3>
                        <div className="card-meta" style={{ display: 'flex', gap: '15px', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>
                          <div className="rating-badge" style={{ color: '#f59e0b', fontWeight: 700 }}>⭐ {mall.rating}</div>
                          <div>📍 {mall.location}</div>
                        </div>
                        <p className="card-description" style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>{mall.description || `Explore premium stores and dining at ${mall.name}.`}</p>
                        <button className="btn-explore" style={{
                          width: '100%',
                          padding: '12px',
                          borderRadius: '12px',
                          background: 'rgba(99, 102, 241, 0.1)',
                          color: 'var(--primary-light)',
                          border: '1px solid rgba(99,102,241,0.2)',
                          fontWeight: 700,
                          transition: 'all 0.3s'
                        }}>Explore Mall →</button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

          </div>
        );
    }
  };

  if (!loggedIn) {
    return <Login handleLogin={handleLogin} handleSignup={handleSignup} />;
  }

  return (
    <div className="app-dashboard">
      <div className="dashboard-sidebar" style={{ background: 'rgba(2, 6, 23, 0.8)', backdropFilter: 'blur(40px)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="brand-section" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '30px', textAlign: 'center' }}>
          <img src={logo} alt="StoreSeeker Logo" style={{ width: '180px', height: 'auto', marginBottom: '10px', filter: 'drop-shadow(0 0 20px rgba(0,255,255,0.1))' }} />
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8 }}>Premium Mall Guide</div>
        </div>

        <div className="nav-menu">
          <div className={`nav-item ${currentPage === 'home' ? 'active' : ''}`} onClick={() => { setCurrentPage('home'); setSelectedMall(null); }}>
            <span className="nav-icon">🏠</span> Home
          </div>
          <div className={`nav-item ${currentPage === 'recommendations' ? 'active' : ''}`} onClick={() => { setCurrentPage('recommendations'); setSelectedMall(null); }}>
            <span className="nav-icon">✨</span> For You
          </div>
          <div className={`nav-item ${currentPage === 'offers' ? 'active' : ''}`} onClick={() => { setCurrentPage('offers'); setSelectedMall(null); }}>
            <span className="nav-icon">🏷️</span> Offers
          </div>
          <div className={`nav-item ${currentPage === 'wishlist' ? 'active' : ''}`} onClick={() => { setCurrentPage('wishlist'); setSelectedMall(null); }}>
            <span className="nav-icon">❤️</span> Wishlist
          </div>
          <div className={`nav-item ${currentPage === 'cart' ? 'active' : ''}`} onClick={() => setShowCart(true)}>
            <span className="nav-icon">🛒</span> Cart
            {cartItems.length > 0 && <span className="badge" style={{ marginLeft: 'auto', background: 'var(--primary)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem' }}>{cartItems.length}</span>}
          </div>

          {/* ADMIN ONLY LINKS */}
          {userData?.role === 'admin' && (
            <>
              <div className="nav-divider" style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '10px 0' }}></div>
              <div style={{ fontSize: '0.7rem', color: '#6366f1', padding: '0 1rem', marginBottom: 5, fontWeight: 'bold', textTransform: 'uppercase' }}>Admin Controls</div>
              <div className={`nav-item ${currentPage === 'analytics' ? 'active' : ''}`} onClick={() => { setCurrentPage('analytics'); setSelectedMall(null); }}>
                <span className="nav-icon">📊</span> Analysis
              </div>
              <div className={`nav-item ${currentPage === 'mall-management' ? 'active' : ''}`} onClick={() => { setCurrentPage('mall-management'); setSelectedMall(null); }}>
                <span className="nav-icon">🏢</span> Manage Malls
              </div>
            </>
          )}

          <div className="nav-divider" style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '10px 0' }}></div>

          <div className={`nav-item ${currentPage === 'rewards' ? 'active' : ''}`} onClick={() => { setCurrentPage('rewards'); setSelectedMall(null); }}>
            <span className="nav-icon">🏆</span> Rewards
          </div>
          <div className={`nav-item ${currentPage === 'help' ? 'active' : ''}`} onClick={() => { setCurrentPage('help'); setSelectedMall(null); }}>
            <span className="nav-icon">❓</span> Help
          </div>
          <div className="nav-item" onClick={() => setShowSettings(true)}>
            <span className="nav-icon">⚙️</span> Settings
          </div>
        </div>

        <div className="user-profile">
          <div className="user-avatar" style={{ fontSize: '1.2rem' }}>{userData?.profilePicture || currentUser.charAt(0).toUpperCase()}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{currentUser}</div>
            <div className="d-flex align-items-center gap-2">
              <div style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 700 }}>{userData?.membershipTier || 'Bronze'} Member</div>
              {userData?.role === 'admin' && <span className="badge bg-primary" style={{ fontSize: '0.6rem' }}>ADMIN</span>}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#ef4444', cursor: 'pointer', marginTop: 4 }} onClick={handleLogout}>Logout</div>
          </div>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header" style={{ background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="search-bar-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search malls, stores, or brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
            />
            <span className="search-icon">🔍</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <div className="crowd-status-wrapper">
              <div className="crowd-indicator-dot" style={{
                background: crowdDensity === 'High' ? '#ef4444' : crowdDensity === 'Medium' ? '#f59e0b' : '#10b981'
              }}></div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.5px', color: 'rgba(255,255,255,0.8)' }}>
                CROWD: {crowdDensity.toUpperCase()}
              </span>
            </div>

            <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              {/* USER PROFILE IN HEADER */}
              <div className="header-user-profile d-flex align-items-center gap-2 px-3 py-1 rounded-pill" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="user-avatar" style={{ width: 32, height: 32, fontSize: '1rem' }}>{userData?.profilePicture || currentUser.charAt(0).toUpperCase()}</div>
                <span className="text-white fw-bold small d-none d-lg-block">{currentUser}</span>
              </div>

              <div className="d-flex align-items-center gap-2" style={{ position: 'relative' }}>
                <button className="action-btn" title="Voice Assistant" onClick={() => setShowVoiceNav(true)}>
                  <span>🎙️</span>
                </button>
                <button className="action-btn" title="Accessibility" onClick={() => setShowAccessibilityMode(true)}>
                  <span>👁️</span>
                </button>
                <button className="action-btn" title="Notifications" onClick={() => setShowNotifications(!showNotifications)}>
                  <span>🔔</span>
                  {notifications.filter(n => !n.read).length > 0 && (
                    <div className="notification-badge" style={{
                      position: 'absolute', top: 0, right: 0,
                      width: '10px', height: '10px', background: '#ef4444',
                      borderRadius: '50%', border: '2px solid #0f172a'
                    }}></div>
                  )}
                </button>
                <button className="action-btn" title="Shopping Cart" onClick={() => setShowCart(true)}>
                  <span>🛒</span>
                  {cartItems.length > 0 && (
                    <span style={{
                      position: 'absolute', top: -5, right: -5, background: 'var(--primary)',
                      color: 'white', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '10px',
                      fontWeight: 900, border: '2px solid var(--surface)'
                    }}>
                      {cartItems.length}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <Notifications
                    notifications={notifications}
                    onClose={() => setShowNotifications(false)}
                    onClear={() => setNotifications([])}
                    onRead={(id) => setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {selectedMall && (
          <div className="mall-context-bar fade-in">
            <div className="mall-context-info">
              <span>🏢</span>
              <span>{selectedMall.name}</span>
            </div>
            <div className="mall-nav-links">
              <div className={`mall-nav-item ${currentPage === 'home' || currentPage === 'mall-home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')}>
                <span>📁</span> Directory
              </div>
              <div className={`mall-nav-item ${currentPage === 'events' ? 'active' : ''}`} onClick={() => setCurrentPage('events')}>
                <span>📅</span> Events
              </div>
              <div className={`mall-nav-item ${currentPage === 'food-court' ? 'active' : ''}`} onClick={() => setCurrentPage('food-court')}>
                <span>🍔</span> Food Court
              </div>
              <div className={`mall-nav-item ${currentPage === 'concierge' ? 'active' : ''}`} onClick={() => setCurrentPage('concierge')}>
                <span>🤖</span> Concierge
              </div>
              <div className={`mall-nav-item ${currentPage === 'community' ? 'active' : ''}`} onClick={() => setCurrentPage('community')}>
                <span>🤝</span> Community
              </div>
              <div className={`mall-nav-item ${currentPage === 'planner' ? 'active' : ''}`} onClick={() => setCurrentPage('planner')}>
                <span>🎬</span> Plan
              </div>
              <div className={`mall-nav-item ${currentPage === 'ar-view' ? 'active' : ''}`} onClick={() => setCurrentPage('ar-view')}>
                <span>🕶️</span> AR Trial
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-content" style={{ overflowY: 'visible' }}>
          {renderDashboardContent()}
          <div style={{ marginTop: 60 }}>
            <Footer
              navigate={(page) => {
                setCurrentPage(page);
                setSelectedMall(null);
              }}
            />
          </div>
        </div>
      </div>

      <ToastContainer
        toasts={toasts}
        removeToast={(id) => setToasts(prev => prev.filter(t => t.id !== id))}
      />

      {showSettings && (
        <Settings
          onClose={() => setShowSettings(false)}
          currentLanguage={language}
          onLanguageChange={setLanguage}
          highContrastEnabled={highContrast}
          onHighContrastChange={setHighContrast}
          budget={shoppingBudget}
          onBudgetChange={setShoppingBudget}
          userData={userData}
          onUpdateUser={handleUpdateUser}
        />
      )}

      {showAccessibilityMode && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 2000, background: 'white' }}>
          <AccessibilityMode
            malls={malls}
            onClose={() => setShowAccessibilityMode(false)}
            onAddToCart={handleAddToCart}
            language={language}
          />
        </div>
      )}
    </div>
  );
};

export default App;
