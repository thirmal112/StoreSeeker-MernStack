const fs = require('fs');
const path = 'd:/stor-seeker/store-seker/store-seker/app/Mall/src/App.css';
const cssToAppend = `

/* Professional Login Overrides */
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top right, #1e1b4b 0%, #0f172a 100%);
  position: relative;
  overflow: hidden;
}

.login-container::before {
  content: '';
  position: absolute;
  width: 150%;
  height: 150%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 60%);
  top: -25%;
  right: -25%;
  z-index: 0;
}

.login-split-card {
  display: flex;
  width: 900px;
  max-width: 95%;
  min-height: 600px;
  background: rgba(30, 41, 59, 0.6); /* Glass effect base */
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  position: relative;
  z-index: 1;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.9), rgba(236, 72, 153, 0.8)), 
              url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80');
  background-size: cover;
  background-position: center;
  background-blend-mode: overlay;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
  position: relative;
}

.login-left-content {
  position: relative;
  z-index: 2;
}

.login-left h2 {
  font-size: 3.5rem;
  line-height: 1.1;
  margin-bottom: 20px;
  font-weight: 800;
  text-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.login-left p {
  font-size: 1.2rem;
  opacity: 0.9;
  max-width: 300px;
  color: rgba(255,255,255,0.9);
}

.login-right {
  flex: 1;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: rgba(15, 23, 42, 0.6);
}

.login-form-container {
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
}

.login-header h2 {
  font-size: 2rem;
  margin-bottom: 10px;
  color: white;
}

.login-header p {
  color: var(--text-muted);
  margin-bottom: 40px;
  font-size: 1rem;
}

.form-group {
  margin-bottom: 24px;
  position: relative;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #94a3b8;
  font-size: 0.9rem;
  font-weight: 500;
  margin-left: 4px;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-sizing: border-box; /* Important fix */
}

.form-input:focus {
  outline: none;
  border-color: var(--primary);
  background: rgba(0, 0, 0, 0.4);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.btn-login-submit {
  width: 100%;
  padding: 16px;
  background: linear-gradient(to right, var(--primary), var(--primary-dark));
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 10px;
}

.btn-login-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
}

.switcher-text {
  text-align: center;
  margin-top: 30px;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.switcher-link {
  color: var(--primary-light);
  cursor: pointer;
  font-weight: 600;
  margin-left: 5px;
  transition: color 0.2s;
}

.switcher-link:hover {
  color: white;
  text-decoration: underline;
}

/* Mobile responsive */
@media (max-width: 900px) {
  .login-split-card {
    flex-direction: column;
    width: 90%;
    min-height: auto;
  }
  .login-left {
    padding: 40px;
    height: 150px;
  }
  .login-left h2 { font-size: 2rem; }
  .login-right { padding: 40px; }
}
`;

fs.appendFileSync(path, cssToAppend);
console.log('CSS appended successfully');
