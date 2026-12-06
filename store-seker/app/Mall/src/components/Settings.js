import React, { useState } from 'react';

const Settings = ({
    onClose,
    currentLanguage,
    onLanguageChange,
    highContrastEnabled,
    onHighContrastChange,
    budget,
    onBudgetChange,
    userData,
    onUpdateUser
}) => {
    const [activeSection, setActiveSection] = useState('profile'); // 'profile', 'app', or 'security'
    const [formData, setFormData] = useState({
        firstName: userData?.firstName || '',
        lastName: userData?.lastName || '',
        phone: userData?.phone || '',
        dateOfBirth: userData?.dateOfBirth ? new Date(userData.dateOfBirth).toISOString().split('T')[0] : '',
        gender: userData?.gender || 'Other',
        preferences: userData?.preferences || [],
        profilePicture: userData?.profilePicture || '👤',
        address: {
            street: userData?.address?.street || '',
            city: userData?.address?.city || '',
            state: userData?.address?.state || '',
            zipCode: userData?.address?.zipCode || '',
            country: userData?.address?.country || ''
        },
        privacy: {
            shareLocation: true,
            publicProfile: false,
            personalizedAds: true
        },
        notifications: {
            orders: true,
            offers: true,
            events: false,
            security: true
        }
    });

    const [securityData, setSecurityData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [securityMsg, setSecurityMsg] = useState({ text: '', type: '' });

    const avatars = ['👤', '🕶️', '👗', '🛍️', '👟', '🍕', '📱', '⌚', '🎨', '🚀'];
    const categories = ['Fashion', 'Technology', 'Food', 'Entertainment', 'Fitness', 'Home Decor', 'Wellness', 'Travel', 'Gardening', 'Art & Design'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: { ...prev[parent], [child]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const togglePreference = (cat) => {
        setFormData(prev => ({
            ...prev,
            preferences: prev.preferences.includes(cat)
                ? prev.preferences.filter(p => p !== cat)
                : [...prev.preferences, cat]
        }));
    };

    const handleSaveProfile = async () => {
        const success = await onUpdateUser({
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
            preferences: formData.preferences,
            profilePicture: formData.profilePicture,
            address: formData.address
        });
        if (success) {
            setSecurityMsg({ text: 'Profile updated successfully!', type: 'success' });
            setTimeout(() => setSecurityMsg({ text: '', type: '' }), 3000);
        }
    };

    const handleUpdatePassword = (e) => {
        e.preventDefault();
        if (securityData.newPassword !== securityData.confirmPassword) {
            setSecurityMsg({ text: 'Passwords do not match', type: 'error' });
            return;
        }
        setSecurityMsg({ text: 'Password update simulated successfully!', type: 'success' });
        setSecurityData({ oldPassword: '', newPassword: '', confirmPassword: '' });
        setTimeout(() => setSecurityMsg({ text: '', type: '' }), 3000);
    };

    return (
        <div className="settings-overlay fade-in" style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(15px)',
            zIndex: 3000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="settings-card shadow-2xl" style={{
                width: '100%',
                maxWidth: '700px',
                height: '85vh',
                background: 'rgba(30, 41, 59, 0.7)',
                borderRadius: '32px',
                padding: '0',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                animation: 'slideUp 0.4s ease-out'
            }}>
                {/* Header */}
                <div style={{ padding: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                            <h2 className="fw-bold m-0" style={{ background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '2.2rem' }}>
                                {userData?.membershipTier || 'Bronze'} Hub
                            </h2>
                            <p className="text-white-50 m-0">Customize your personalized mall experience</p>
                        </div>
                        <button onClick={onClose} className="btn-close-custom" style={{
                            background: 'rgba(255,255,255,0.05)', border: 'none', color: '#94a3b8', width: '44px', height: '44px', borderRadius: '50%', cursor: 'pointer', transition: 'all 0.3s'
                        }}>✕</button>
                    </div>
                </div>

                <div className="d-flex flex-column flex-lg-row h-100 overflow-hidden">
                    {/* Sidebar Nav */}
                    <div style={{ width: '220px', background: 'rgba(15, 23, 42, 0.3)', padding: '20px', borderRight: '1px solid rgba(255,255,255,0.05)' }} className="d-none d-lg-block">
                        <div className="d-flex flex-column gap-2">
                            <button onClick={() => setActiveSection('profile')} className={`nav-link text-start rounded-3 p-3 border-0 transition-all ${activeSection === 'profile' ? 'bg-primary text-white' : 'text-white-50'}`}>
                                <span className="me-2">👤</span> Profile
                            </button>
                            <button onClick={() => setActiveSection('app')} className={`nav-link text-start rounded-3 p-3 border-0 transition-all ${activeSection === 'app' ? 'bg-primary text-white' : 'text-white-50'}`}>
                                <span className="me-2">⚙️</span> Preferences
                            </button>
                            <button onClick={() => setActiveSection('security')} className={`nav-link text-start rounded-3 p-3 border-0 transition-all ${activeSection === 'security' ? 'bg-primary text-white' : 'text-white-50'}`}>
                                <span className="me-2">🔒</span> Security
                            </button>
                        </div>

                        <div className="mt-auto pt-5">
                            <div className="p-3 rounded-4" style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                                <div className="small fw-bold text-primary mb-1">REWARDS</div>
                                <div className="h4 m-0 fw-bold">✨ {userData?.points || 0}</div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Tabs */}
                    <div className="d-lg-none p-3 d-flex gap-2" style={{ background: 'rgba(0,0,0,0.2)' }}>
                        <button onClick={() => setActiveSection('profile')} className={`btn btn-sm flex-grow-1 rounded-pill ${activeSection === 'profile' ? 'btn-primary' : 'btn-outline-secondary'}`}>Profile</button>
                        <button onClick={() => setActiveSection('app')} className={`btn btn-sm flex-grow-1 rounded-pill ${activeSection === 'app' ? 'btn-primary' : 'btn-outline-secondary'}`}>Prefs</button>
                        <button onClick={() => setActiveSection('security')} className={`btn btn-sm flex-grow-1 rounded-pill ${activeSection === 'security' ? 'btn-primary' : 'btn-outline-secondary'}`}>Vault</button>
                    </div>

                    {/* Main Content Area */}
                    <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }} className="custom-scrollbar">
                        {securityMsg.text && (
                            <div className={`alert ${securityMsg.type === 'success' ? 'alert-success' : 'alert-danger'} fade-in mb-4 rounded-4`}>
                                {securityMsg.text}
                            </div>
                        )}

                        {activeSection === 'profile' && (
                            <div className="fade-in">
                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <div style={{ width: 4, height: 20, background: '#6366f1', borderRadius: 2 }}></div>
                                        Identity & Appearance
                                    </h5>
                                    <div className="mb-4">
                                        <label className="text-white-50 x-small text-uppercase fw-bold mb-3 d-block">CHOOSE AVATAR</label>
                                        <div className="d-flex flex-wrap gap-2 p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.2)' }}>
                                            {avatars.map(icon => (
                                                <button key={icon} onClick={() => setFormData({ ...formData, profilePicture: icon })} className={`avatar-btn ${formData.profilePicture === icon ? 'active' : ''}`}>{icon}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">FIRST NAME</label>
                                            <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">LAST NAME</label>
                                            <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-12">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">EMAIL ADDRESS (Read-only)</label>
                                            <input type="email" value={userData?.email || 'N/A'} readOnly className="custom-input" style={{ background: 'rgba(0,0,0,0.4)', opacity: 0.7, cursor: 'not-allowed' }} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">PHONE NUMBER</label>
                                            <input type="tel" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">GENDER</label>
                                            <select name="gender" value={formData.gender} onChange={handleInputChange} className="custom-input">
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Non-binary">Non-binary</option>
                                                <option value="Prefer not to say">Prefer not to say</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">DATE OF BIRTH</label>
                                            <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                    </div>
                                </section>

                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <div style={{ width: 4, height: 20, background: '#10b981', borderRadius: 2 }}></div>
                                        Logistics & Address
                                    </h5>
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">STREET ADDRESS</label>
                                            <input type="text" name="address.street" placeholder="123 Mall Ave" value={formData.address.street} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">CITY</label>
                                            <input type="text" name="address.city" placeholder="Metropolis" value={formData.address.city} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-md-3">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">STATE</label>
                                            <input type="text" name="address.state" placeholder="NY" value={formData.address.state} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-md-3">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">ZIP CODE</label>
                                            <input type="text" name="address.zipCode" placeholder="10001" value={formData.address.zipCode} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                        <div className="col-12">
                                            <label className="text-white-50 x-small fw-bold mb-1 d-block">COUNTRY</label>
                                            <input type="text" name="address.country" placeholder="United States" value={formData.address.country} onChange={handleInputChange} className="custom-input" />
                                        </div>
                                    </div>
                                </section>

                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <div style={{ width: 4, height: 20, background: '#a855f7', borderRadius: 2 }}></div>
                                        Shopping Interests
                                    </h5>
                                    <div className="d-flex flex-wrap gap-2">
                                        {categories.map(cat => (
                                            <button key={cat} onClick={() => togglePreference(cat)} className={`interest-tag ${formData.preferences.includes(cat) ? 'active' : ''}`}>{cat}</button>
                                        ))}
                                    </div>
                                </section>

                                <button onClick={handleSaveProfile} className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg mt-4" style={{ background: 'linear-gradient(to right, #6366f1, #a855f7)', border: 'none' }}>
                                    Save Premium Profile
                                </button>
                            </div>
                        )}

                        {activeSection === 'app' && (
                            <div className="fade-in">
                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 text-primary">Notifications</h5>
                                    <div className="glass-panel p-4 rounded-4 mb-4">
                                        {[
                                            { id: 'orders', label: 'Order Status updates', icon: '📦' },
                                            { id: 'offers', label: 'Exclusive Deals & Drops', icon: '🔥' },
                                            { id: 'events', label: 'Mall Events & Flash Sales', icon: '🎪' }
                                        ].map(item => (
                                            <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 last-mb-0">
                                                <div className="d-flex align-items-center gap-3">
                                                    <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                                                    <div>
                                                        <div className="fw-bold small">{item.label}</div>
                                                        <div className="x-small text-white-50">Instant push notifications</div>
                                                    </div>
                                                </div>
                                                <div className="form-check form-switch">
                                                    <input className="form-check-input" type="checkbox" checked={formData.notifications[item.id]}
                                                        onChange={() => setFormData({ ...formData, notifications: { ...formData.notifications, [item.id]: !formData.notifications[item.id] } })} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 text-info">Regional & Accessibility</h5>
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label className="text-white-50 small mb-2 d-block">LANGUAGE</label>
                                            <div className="d-flex gap-2">
                                                {['en', 'es', 'fr'].map(lang => (
                                                    <button key={lang} onClick={() => onLanguageChange(lang)} className={`btn flex-grow-1 rounded-pill ${currentLanguage === lang ? 'btn-primary' : 'btn-outline-secondary'}`}>
                                                        {lang === 'en' ? 'English' : lang === 'es' ? 'Spanish' : 'French'}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h5 className="fw-bold mb-4 text-warning">Financial Boundaries</h5>
                                    <div className="glass-panel p-4 rounded-4">
                                        <div className="d-flex justify-content-between mb-2">
                                            <span className="small text-white-50">Monthly Shopping Budget</span>
                                            <span className="fw-bold text-primary">${budget}</span>
                                        </div>
                                        <input type="range" min="50" max="5000" step="50" value={budget} onChange={(e) => onBudgetChange(parseInt(e.target.value))} className="form-range" />
                                    </div>
                                </section>
                            </div>
                        )}

                        {activeSection === 'security' && (
                            <div className="fade-in">
                                <section className="mb-5">
                                    <h5 className="fw-bold mb-4 text-primary">Vault Security</h5>
                                    <form onSubmit={handleUpdatePassword} className="glass-panel p-4 rounded-4">
                                        <div className="mb-3">
                                            <label className="x-small text-white-50 mb-1 d-block">CURRENT PASSWORD</label>
                                            <input type="password" required className="custom-input" value={securityData.oldPassword} onChange={(e) => setSecurityData({ ...securityData, oldPassword: e.target.value })} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="x-small text-white-50 mb-1 d-block">NEW PASSWORD</label>
                                            <input type="password" required className="custom-input" value={securityData.newPassword} onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })} />
                                        </div>
                                        <div className="mb-4">
                                            <label className="x-small text-white-50 mb-1 d-block">CONFIRM NEW PASSWORD</label>
                                            <input type="password" required className="custom-input" value={securityData.confirmPassword} onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })} />
                                        </div>
                                        <button type="submit" className="btn btn-outline-primary w-100 rounded-pill">Securely Update Password</button>
                                    </form>
                                </section>

                                <section className="mt-5 p-4 rounded-4 border border-danger-subtle" style={{ background: 'rgba(239, 68, 68, 0.05)' }}>
                                    <h6 className="text-danger fw-bold mb-2">CRITICAL ACTION</h6>
                                    <p className="small text-white-50 mb-3">Delete your account and all associated reward points permanently.</p>
                                    <button className="btn btn-sm btn-outline-danger w-100 rounded-pill" onClick={() => alert('Account deletion would happen here.')}>DEACTIVATE ACCOUNT</button>
                                </section>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slideUp {
                    from { transform: translateY(30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .avatar-btn {
                    width: 50px; height: 50px; border-radius: 50%; border: 2px solid transparent; 
                    background: rgba(255,255,255,0.05); font-size: 1.5rem; transition: all 0.2s;
                }
                .avatar-btn:hover { background: rgba(255,255,255,0.1); }
                .avatar-btn.active { border-color: #6366f1; background: rgba(99, 102, 241, 0.2); transform: scale(1.1); }
                
                .interest-tag {
                    padding: 8px 18px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
                    background: transparent; color: rgba(255,255,255,0.7); font-size: 0.85rem; transition: all 0.3s;
                }
                .interest-tag:hover { background: rgba(255,255,255,0.05); }
                .interest-tag.active { background: #6366f1; border-color: #6366f1; color: white; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

                .custom-input {
                    width: 100%; padding: 12px 20px; border-radius: 12px; background: rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1); color: white; transition: border 0.3s;
                }
                .custom-input:focus { border-color: #6366f1; outline: none; background: rgba(0,0,0,0.3); }
                
                .glass-panel { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); }
                .x-small { font-size: 0.75rem; }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default Settings;
