import React from 'react';

const Notifications = ({ notifications, onClear, onClose, onRead }) => {
    return (
        <div className="notifications-dropdown" style={{
            position: 'absolute',
            top: '60px',
            right: 0,
            width: '320px',
            maxHeight: '450px',
            background: 'rgba(30, 41, 59, 0.98)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div className="p-3 border-bottom border-secondary d-flex justify-content-between align-items-center">
                <h6 className="m-0 fw-bold text-white">Notifications</h6>
                <button
                    onClick={onClear}
                    className="btn btn-sm text-primary p-0 h6 m-0"
                    style={{ fontSize: '0.75rem', background: 'none', border: 'none' }}
                >
                    Clear All
                </button>
            </div>

            <div className="overflow-auto" style={{ flex: 1 }}>
                {notifications.length === 0 ? (
                    <div className="p-5 text-center text-white-50">
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔔</div>
                        <p className="small mb-0">No new alerts</p>
                    </div>
                ) : (
                    notifications.map((n, i) => (
                        <div
                            key={n.id}
                            onClick={() => onRead(n.id)}
                            className="p-3 border-bottom border-secondary transition-all"
                            style={{
                                cursor: 'pointer',
                                background: n.read ? 'transparent' : 'rgba(99, 102, 241, 0.05)',
                                borderLeft: n.read ? 'none' : '3px solid #6366f1'
                            }}
                        >
                            <div className="d-flex gap-3">
                                <div style={{ fontSize: '1.2rem' }}>
                                    {n.type === 'offer' ? '🏷️' :
                                        n.type === 'alert' ? '⚠️' :
                                            n.type === 'cart' ? '🛒' :
                                                n.type === 'wishlist' ? '❤️' :
                                                    n.type === 'booking' ? '🎟️' : '📢'}
                                </div>
                                <div>
                                    <p className={`small mb-1 ${n.read ? 'text-white-50' : 'text-white fw-bold'}`}>
                                        {n.message}
                                    </p>
                                    <p style={{ fontSize: '0.65rem' }} className="text-muted m-0">{n.time}</p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="p-2 bg-dark text-center">
                <button
                    onClick={onClose}
                    className="btn btn-sm text-white-50 w-100"
                    style={{ fontSize: '0.75rem' }}
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default Notifications;
