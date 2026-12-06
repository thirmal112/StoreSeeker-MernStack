const fs = require('fs');
const path = 'd:/stor-seeker/store-seker/store-seker/app/Mall/src/App.css';
const cssToAppend = `

/* Dashboard Layout */
.app-dashboard {
  display: flex;
  height: 100vh;
  background: radial-gradient(circle at top right, #1e1b4b 0%, #0f172a 100%);
  color: white;
  overflow: hidden;
  font-family: 'Inter', sans-serif;
}

/* Sidebar */
.dashboard-sidebar {
  width: 280px;
  background: rgba(30, 41, 59, 0.4);
  backdrop-filter: blur(15px);
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  padding: 24px;
  z-index: 10;
}

.brand-section {
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 24px;
}

.brand-title {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary-light), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.brand-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  opacity: 0.8;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.nav-item:hover, .nav-item.active {
  background: rgba(99, 102, 241, 0.15);
  color: white;
}

.nav-icon {
  font-size: 1.2rem;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
}

/* Main Content Area */
.dashboard-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.dashboard-header {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  /* background: rgba(15, 23, 42, 0.6); */
}

.search-bar-container {
  position: relative;
  width: 400px;
}

.search-input {
  width: 100%;
  padding: 12px 20px;
  padding-left: 45px;
  border-radius: 30px;
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255,255,255,0.1);
  color: white;
  font-size: 0.95rem;
  transition: all 0.2s;
}

.search-input:focus {
  background: rgba(30, 41, 59, 0.9);
  border-color: var(--primary);
  outline: none;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.search-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
}

.header-actions {
  display: flex;
  gap: 15px;
}

.action-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255,255,255,0.1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: rgba(255,255,255,0.1);
  transform: translateY(-2px);
}

/* Dashboard Scrolling Content */
.dashboard-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 40px 40px 40px;
}

.hero-banner {
  height: 200px;
  border-radius: 24px;
  background: linear-gradient(to right, #4f46e5, #9333ea);
  margin-bottom: 40px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 0 60px;
  box-shadow: 0 20px 40px -10px rgba(79, 70, 229, 0.5);
}

.hero-banner::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 50%;
  height: 100%;
  background: url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80') no-repeat right center;
  background-size: cover;
  opacity: 0.3;
  mix-blend-mode: overlay;
}

.hero-text h1 {
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  font-weight: 800;
}

.hero-text p {
  font-size: 1.1rem;
  opacity: 0.9;
  max-width: 500px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.view-all-link {
  color: var(--primary-light);
  font-size: 0.9rem;
  cursor: pointer;
  font-weight: 600;
}

/* Modern Mall Grid */
.modern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.modern-card {
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
}

.modern-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
  border-color: var(--primary);
  background: rgba(30, 41, 59, 0.8);
}

.card-image-wrapper {
  height: 220px;
  position: relative;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.modern-card:hover .card-image {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  top: 15px;
  left: 15px;
  display: flex;
  gap: 8px;
}

.status-badge {
  background: rgba(34, 197, 94, 0.9);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.2);
}

.card-content-area {
  padding: 20px;
}

.card-title {
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: white;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 15px;
}

.rating-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #fbbf24; 
  font-weight: 600;
}

.btn-explore {
  width: 100%;
  padding: 12px;
  background: rgba(255,255,255,0.1);
  border: none;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.modern-card:hover .btn-explore {
  background: var(--primary);
}

`;

fs.appendFileSync(path, cssToAppend);
console.log('Dashboard CSS appended successfully');
