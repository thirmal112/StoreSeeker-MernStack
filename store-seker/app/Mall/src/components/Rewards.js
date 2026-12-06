import React, { useState } from 'react';
import axios from 'axios';

const Rewards = ({ userId, userData, addNotification, onRefreshUser }) => {
    const [quests] = useState([
        { id: 1, title: 'Window Shopper', desc: 'Visit 3 different malls', progress: 1, total: 3, points: 50, completed: false },
        { id: 2, title: 'Food Critic', desc: 'Order from 2 restaurants', progress: 0, total: 2, points: 100, completed: false },
        { id: 3, title: 'Socialite', desc: 'Add 5 items to wishlist', progress: 2, total: 5, points: 75, completed: false }
    ]);

    const tiers = [
        { name: 'Bronze', min: 0, next: 100, color: '#cd7f32' },
        { name: 'Silver', min: 100, next: 500, color: '#94a3b8' },
        { name: 'Gold', min: 500, next: 1000, color: '#f59e0b' },
        { name: 'Platinum', min: 1000, next: 2500, color: '#6366f1' },
        { name: 'Diamond', min: 2500, next: 10000, color: '#06b6d4' }
    ];

    const currentPoints = userData?.points || 0;
    const currentTierName = userData?.membershipTier || 'Bronze';
    const currentTier = tiers.find(t => t.name === currentTierName) || tiers[0];
    const progressToNext = ((currentPoints - currentTier.min) / (currentTier.next - currentTier.min)) * 100;

    const handleRedeem = async (reward) => {
        if (currentPoints >= reward.cost) {
            try {
                const res = await axios.post(`http://localhost:5000/api/users/${userId}/redeem`, { points: reward.cost });
                if (res.data.success) {
                    addNotification(`🎉 Successfully redeemed: ${reward.name}!`, 'success');
                    alert(`✅ Redemption Confirmed!\nYour ${reward.name} voucher has been sent to your registered email.`);
                    if (onRefreshUser) onRefreshUser();
                }
            } catch (err) {
                console.error('Redeem error:', err);
                addNotification('Redemption failed. Please try again.', 'error');
            }
        } else {
            addNotification(`Oops! You need ${reward.cost - currentPoints} more points for this.`, 'error');
        }
    };

    return (
        <div className="rewards-container fade-in p-4" style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--text)' }}>
            <div className="mb-5 d-flex justify-content-between align-items-end">
                <div>
                    <h1 className="fw-bold mb-1" style={{ fontSize: '3rem', letterSpacing: '-1.5px' }}>Elite Rewards</h1>
                    <p className="text-white-50 fs-5">Exclusive benefits for our most valued shoppers.</p>
                </div>
                <div className="text-end d-none d-md-block">
                    <span className="badge p-3 px-4 rounded-pill shadow-lg" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-light)', border: '1px solid var(--primary)', fontSize: '1rem' }}>
                        ID: {userId?.slice(-6).toUpperCase()}
                    </span>
                </div>
            </div>

            <div className="row g-4">
                {/* Points Dashboard */}
                <div className="col-12">
                    <div className="p-5 rounded-5 border border-secondary shadow-lg d-flex flex-column flex-md-row justify-content-between align-items-center"
                        style={{ background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9))', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div className="mb-4 mb-md-0">
                            <p className="text-white-50 text-uppercase small fw-bold mb-2 tracking-widest">Available Balance</p>
                            <h1 className="display-1 fw-bold m-0" style={{ color: currentTier.color, textShadow: `0 0 30px ${currentTier.color}44` }}>
                                {currentPoints.toLocaleString()} <span style={{ fontSize: '2rem', opacity: 0.6 }}>pts</span>
                            </h1>
                            <div className="mt-3 d-flex align-items-center gap-2">
                                <div style={{ width: 12, height: 12, borderRadius: '50%', background: currentTier.color, boxShadow: `0 0 10px ${currentTier.color}` }}></div>
                                <span className="fw-bold text-uppercase" style={{ letterSpacing: '2px', color: currentTier.color }}>{currentTier.name} MEMBER</span>
                            </div>
                        </div>
                        <div className="text-center text-md-end w-100 max-w-400" style={{ maxWidth: '400px' }}>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-white-50 small">Next Tier: <b>{tiers[tiers.indexOf(currentTier) + 1]?.name || 'Maxed Out'}</b></span>
                                <span className="text-white small fw-bold">{Math.round(progressToNext)}%</span>
                            </div>
                            <div className="progress shadow-sm" style={{ height: '14px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                <div className="progress-bar progress-bar-striped progress-bar-animated"
                                    style={{ width: `${progressToNext}%`, background: `linear-gradient(to right, ${currentTier.color}, #6366f1)`, borderRadius: '10px' }}></div>
                            </div>
                            <p className="text-white-50 small mt-3">
                                {currentTier.next - currentPoints > 0
                                    ? `Earn ${(currentTier.next - currentPoints).toLocaleString()} more points to reach ${tiers[tiers.indexOf(currentTier) + 1]?.name}!`
                                    : "You've reached the highest rank!"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Daily Quests */}
                <div className="col-lg-5 col-md-12">
                    <div className="glass-card p-4 rounded-5 h-100" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold m-0">🎯 Daily Quests</h4>
                            <span className="badge bg-danger rounded-pill">Expires in 8h</span>
                        </div>
                        <div className="d-flex flex-column gap-3">
                            {quests.map(q => (
                                <div key={q.id} className="p-3 rounded-4 border border-secondary transition-all hover-up" style={{ background: 'rgba(0,0,0,0.2)' }}>
                                    <div className="d-flex justify-content-between mb-2">
                                        <b className="text-white">{q.title}</b>
                                        <span className="text-success small fw-bold">+{q.points} Pts</span>
                                    </div>
                                    <p className="text-white-50 small mb-3">{q.desc}</p>
                                    <div className="progress" style={{ height: '6px', background: 'rgba(255,255,255,0.05)' }}>
                                        <div className="progress-bar bg-success" style={{ width: `${(q.progress / q.total) * 100}%` }}></div>
                                    </div>
                                    <div className="d-flex justify-content-between mt-2">
                                        <span className="text-white-50 small">{q.progress}/{q.total} completed</span>
                                        {q.completed && <span className="text-success small">Done ✅</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Rewards Grid */}
                <div className="col-lg-7 col-md-12">
                    <div className="glass-card p-4 rounded-5 h-100" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                        <h4 className="fw-bold mb-4">💎 Elite Benefits</h4>
                        <div className="row g-3">
                            {[
                                { name: "VIP Parking Space", cost: 500, icon: '🅿️', color: '#6366f1' },
                                { name: "$20 Dining Credit", cost: 1500, icon: '🍴', color: '#f59e0b' },
                                { name: "Exclusive Lounge Access", cost: 3000, icon: '🍹', color: '#a855f7' },
                                { name: "Personal Shopper (1hr)", cost: 5000, icon: '🛍️', color: '#10b981' },
                                { name: "Valet Pick-up & Drop", cost: 2000, icon: '🚗', color: '#ef4444' },
                                { name: "Cinema Gold Ticket", cost: 1200, icon: '🎬', color: '#06b6d4' }
                            ].map((reward, i) => (
                                <div key={i} className="col-md-6 col-sm-6">
                                    <div className="p-4 rounded-4 border border-secondary text-center h-100 d-flex flex-column justify-content-between transition-all hover-up"
                                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{reward.icon}</div>
                                        <h5 className="fw-bold mb-2" style={{ fontSize: '1.1rem' }}>{reward.name}</h5>
                                        <div>
                                            <p className="fw-bold mb-3" style={{ color: reward.color, fontSize: '1.2rem' }}>{reward.cost.toLocaleString()} <span className="small opacity-50">Pts</span></p>
                                            <button
                                                className={`btn w-100 rounded-pill fw-bold py-2 ${currentPoints >= reward.cost ? 'btn-primary' : 'btn-outline-secondary disabled'}`}
                                                onClick={() => handleRedeem(reward)}
                                                style={{ border: 'none', background: currentPoints >= reward.cost ? `linear-gradient(45deg, ${reward.color}, #6366f1)` : '' }}
                                            >
                                                {currentPoints >= reward.cost ? 'REDEEM' : 'LOCKED'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Rewards;
