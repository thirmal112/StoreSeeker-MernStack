import React, { useState } from 'react';
import logo from '../logo.svg';

const Login = ({ handleLogin, handleSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [role, setRole] = useState('user');

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await handleSignup(signupUsername, signupPassword, role);
      setUsername(signupUsername);
      setPassword(signupPassword);
      setShowSignup(false);
    } catch (error) {
      // Error handling usually in App.js
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await handleLogin(username, password);
    } catch (error) {
    }
    setLoading(false);
  };

  return (
    <div className="login-container fade-in" style={{
      background: 'radial-gradient(circle at top right, #0f172a 0%, #020617 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Decorative Glows */}
      <div style={{ position: 'absolute', top: '10%', right: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(2, 132, 199, 0.1) 0%, transparent 70%)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', left: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.05) 0%, transparent 70%)', zIndex: 0 }}></div>

      <div className="login-split-card" style={{
        width: '1000px',
        maxWidth: '95vw',
        height: '650px',
        display: 'flex',
        borderRadius: '32px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 50px 150px rgba(0,0,0,0.8)',
        zIndex: 1
      }}>
        {/* Left Side: Brand Panel */}
        <div className="login-left" style={{
          flex: 1,
          background: 'linear-gradient(135deg, #0a192f 0%, #040d1e 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          position: 'relative'
        }}>
          {/* Subtle logo glow */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(0,255,255,0.08) 0%, transparent 70%)', zIndex: 0 }}></div>

          <div className="login-left-content" style={{ textAlign: 'center', maxWidth: '100%', position: 'relative', zIndex: 1 }}>
            <img
              src={logo}
              alt="StoreSeeker Logo Icon"
              style={{ width: '340px', height: 'auto', filter: 'drop-shadow(0 0 60px rgba(0,255,255,0.1))', marginBottom: '20px' }}
            />
          </div>
        </div>

        {/* Right Side: Form Panel with Glassmorphism */}
        <div className="login-right" style={{
          flex: 1,
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(40px)',
          padding: '80px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div className="login-form-container" style={{ maxWidth: '380px', width: '100%' }}>
            <div className="login-header" style={{ marginBottom: '45px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--primary-light)', marginBottom: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
                StoreSeeker.
              </h2>
              <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '12px', letterSpacing: '-1.5px', color: '#fff' }}>
                {showSignup ? 'Join us' : 'Welcome Back'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '1.1rem', fontWeight: 400, opacity: 0.8 }}>
                {showSignup ? 'Start your premium mall journey today.' : 'Login to your intelligence dashboard.'}
              </p>
            </div>

            {/* Premium Role Selector Toggle */}
            <div style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', padding: '5px', borderRadius: '14px', marginBottom: '40px', width: 'fit-content' }}>
              <button
                onClick={() => setRole('user')}
                style={{
                  padding: '12px 30px',
                  borderRadius: '10px',
                  background: role === 'user' ? 'var(--primary)' : 'transparent',
                  color: role === 'user' ? '#fff' : '#94a3b8',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                USER
              </button>
              <button
                onClick={() => setRole('admin')}
                style={{
                  padding: '12px 30px',
                  borderRadius: '10px',
                  background: role === 'admin' ? 'var(--primary)' : 'transparent',
                  color: role === 'admin' ? '#fff' : '#94a3b8',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                ADMIN
              </button>
            </div>

            {showSignup ? (
              <form onSubmit={handleSignupSubmit} className="fade-in">
                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px', display: 'block' }}>Username</label>
                  <input
                    className="form-input glass-input"
                    type="text"
                    value={signupUsername}
                    onChange={(e) => setSignupUsername(e.target.value)}
                    required
                    placeholder="Enter your name"
                    style={{ padding: '16px 20px', fontSize: '1.05rem', borderRadius: '16px' }}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '32px' }}>
                  <label style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px', display: 'block' }}>Password</label>
                  <input
                    className="form-input glass-input"
                    type="password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    style={{ padding: '16px 20px', fontSize: '1.05rem', borderRadius: '16px' }}
                  />
                </div>
                <button type="submit" className="btn-login-submit glow-hover" disabled={loading} style={{
                  padding: '18px',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  borderRadius: '16px',
                  background: 'linear-gradient(to right, #0284c7, #0369a1)',
                  boxShadow: '0 20px 40px rgba(2, 132, 199, 0.25)'
                }}>
                  {loading ? 'PROCESSING...' : 'GET STARTED'}
                </button>
                <div className="switcher-text" style={{ marginTop: '30px', color: '#64748b', fontWeight: 500 }}>
                  Already a member?
                  <span className="switcher-link" onClick={() => setShowSignup(false)} style={{ color: 'var(--accent)', fontWeight: 700, marginLeft: '8px' }}>Log In</span>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="fade-in">
                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px', display: 'block' }}>Username</label>
                  <input
                    className="form-input glass-input"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="Enter your name"
                    style={{ padding: '16px 20px', fontSize: '1.05rem', borderRadius: '16px' }}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '32px' }}>
                  <label style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px', display: 'block' }}>Password</label>
                  <input
                    className="form-input glass-input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    style={{ padding: '16px 20px', fontSize: '1.05rem', borderRadius: '16px' }}
                  />
                </div>
                <button type="submit" className="btn-login-submit glow-hover" disabled={loading} style={{
                  padding: '18px',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  borderRadius: '16px',
                  background: 'linear-gradient(to right, #0284c7, #0369a1)',
                  boxShadow: '0 20px 40px rgba(2, 132, 199, 0.25)'
                }}>
                  {loading ? 'VERIFYING...' : 'SIGN IN'}
                </button>
                <div className="switcher-text" style={{ marginTop: '30px', color: '#64748b', fontWeight: 500 }}>
                  New to StoreSeeker?
                  <span className="switcher-link" onClick={() => setShowSignup(true)} style={{ color: 'var(--accent)', fontWeight: 700, marginLeft: '8px' }}>Create Account</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;