import React, { useState } from 'react';

const FoodCourt = ({ mallId, onAddNotification }) => {
    const [activeTab, setActiveTab] = useState('restaurants'); // restaurants | tables
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    const restaurants = [
        {
            id: 1, name: 'Burger King', cuisine: 'Fast Food', rating: 4.2, status: 'Busy',
            menu: [
                { name: 'Whopper Meal', price: 12.99, icon: '🍔' },
                { name: 'Chicken Fries', price: 6.49, icon: '🍟' }
            ]
        },
        {
            id: 2, name: 'Subway', cuisine: 'Healthy', rating: 4.5, status: 'Moderate',
            menu: [
                { name: 'Footlong Sub', price: 10.99, icon: '🥖' },
                { name: 'Garden Salad', price: 8.99, icon: '🥗' }
            ]
        },
        {
            id: 3, name: 'Pizza Hut', cuisine: 'Italian', rating: 4.3, status: 'Quiet',
            menu: [
                { name: 'Pepperoni Pizza', price: 15.99, icon: '🍕' },
                { name: 'Garlic Bread', price: 4.99, icon: '🥖' }
            ]
        },
        {
            id: 4, name: 'Sushimori', cuisine: 'Japanese', rating: 4.8, status: 'Moderate',
            menu: [
                { name: 'Dragon Roll', price: 14.99, icon: '🍣' },
                { name: 'Miso Soup', price: 3.99, icon: '🍲' }
            ]
        },
        {
            id: 5, name: 'Glow Juice', cuisine: 'Drinks', rating: 4.6, status: 'Quiet',
            menu: [
                { name: 'Green Detox', price: 7.99, icon: '🍹' },
                { name: 'Acai Bowl', price: 11.49, icon: '🥣' }
            ]
        }
    ];

    const tables = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        status: i % 3 === 0 ? 'occupied' : 'available',
        capacity: i % 2 === 0 ? 4 : 2
    }));

    const handleOrder = (item, shop) => {
        onAddNotification(`🍽️ Order Placed: ${item.name} from ${shop}`, 'cart');
        alert(`🍽️ Order Placed: ${item.name} from ${shop}!\nEstimated prep time: 15 mins.\n+5 Rewards Points earned.`);
    };

    return (
        <div className="fade-in p-2">
            <div className="d-flex justify-content-between align-items-center mb-5">
                <div>
                    <h1 className="fw-bold mb-1 text-white">Food Court</h1>
                    <p className="text-white-50">Local favorites and international cuisines.</p>
                </div>
                <div className="bg-dark p-1 rounded-pill border border-secondary d-flex">
                    <button
                        onClick={() => setActiveTab('restaurants')}
                        className={`btn btn-sm rounded-pill px-4 ${activeTab === 'restaurants' ? 'btn-primary' : 'btn-dark text-secondary'}`}
                    >
                        🍴 Restaurants
                    </button>
                    <button
                        onClick={() => setActiveTab('tables')}
                        className={`btn btn-sm rounded-pill px-4 ${activeTab === 'tables' ? 'btn-primary' : 'btn-dark text-secondary'}`}
                    >
                        📍 Tables
                    </button>
                </div>
            </div>

            {activeTab === 'restaurants' ? (
                <div className="row g-4">
                    {restaurants.map(res => (
                        <div key={res.id} className="col-md-6 col-lg-4">
                            <div className="glass-card p-4 rounded-4 border border-secondary bg-dark h-100 transition-all hover-up">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <div>
                                        <h4 className="fw-bold text-white mb-1">{res.name}</h4>
                                        <div className="d-flex gap-2 align-items-center">
                                            <span className="badge bg-secondary rounded-pill small">{res.cuisine}</span>
                                            <span className="text-warning small">⭐ {res.rating}</span>
                                        </div>
                                    </div>
                                    <span className={`small fw-bold ${res.status === 'Busy' ? 'text-danger' : res.status === 'Moderate' ? 'text-warning' : 'text-success'}`}>
                                        ● {res.status}
                                    </span>
                                </div>

                                <button
                                    className="btn btn-outline-secondary btn-sm w-100 rounded-pill text-white mb-3"
                                    onClick={() => setSelectedRestaurant(selectedRestaurant === res.id ? null : res.id)}
                                >
                                    {selectedRestaurant === res.id ? 'Hide Menu' : 'View Menu'}
                                </button>

                                {selectedRestaurant === res.id && (
                                    <div className="mt-3 py-3 border-top border-secondary fade-in">
                                        {res.menu.map((item, idx) => (
                                            <div key={idx} className="d-flex justify-content-between align-items-center mb-3">
                                                <div className="d-flex align-items-center gap-2">
                                                    <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                                                    <div>
                                                        <p className="text-white small fw-bold mb-0">{item.name}</p>
                                                        <p className="text-white-50 small mb-0">${item.price}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    className="btn btn-primary btn-sm rounded-circle"
                                                    style={{ width: 30, height: 30, padding: 0 }}
                                                    onClick={() => handleOrder(item, res.name)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="glass-card p-5 rounded-4 border border-secondary bg-dark text-center">
                    <h4 className="fw-bold text-white mb-4">Select a Table to Reserve</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '20px' }}>
                        {tables.map(t => (
                            <div
                                key={t.id}
                                onClick={() => t.status === 'available' && alert(`🪑 Reserved Table ${t.id} for 45 minutes.\nEnjoy your meal!`)}
                                className={`p-3 rounded-4 border transition-all ${t.status === 'available' ? 'border-success text-success bg-success-soft cursor-pointer hover-up' : 'border-danger text-danger opacity-50'}`}
                                style={{
                                    background: t.status === 'available' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.05)',
                                    cursor: t.status === 'available' ? 'pointer' : 'not-allowed'
                                }}
                            >
                                <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>🪑</div>
                                <div className="fw-bold">T-{t.id}</div>
                                <div className="small opacity-75">{t.capacity} Seats</div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 d-flex justify-content-center gap-4">
                        <div className="d-flex align-items-center gap-2 small text-success">
                            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981' }}></span> Available
                        </div>
                        <div className="d-flex align-items-center gap-2 small text-danger">
                            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }}></span> Occupied
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FoodCourt;
