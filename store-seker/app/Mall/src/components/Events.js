import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Events = ({ userId, mallId, onAddNotification }) => {
    const [bookedTicket, setBookedTicket] = useState(null);
    const [events, setEvents] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Music', 'Fashion', 'Kids', 'Workshops'];

    useEffect(() => {
        const mockEvents = [
            { id: '1', type: 'Music', title: 'Summer Vibes Fest', date: 'Jul 20, 2026', image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?w=500', price: 25, location: 'Central Atrium', description: 'Live performances by local indie bands and DJs.' },
            { id: '2', type: 'Kids', title: 'Magic & Wonders', date: 'Jul 21, 2026', image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?w=500', price: 10, location: 'Kids Zone', description: 'An interactive magic show for children of all ages.' },
            { id: '3', type: 'Workshops', title: 'Tech Expo 2026', date: 'Aug 01, 2026', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=500', price: 0, location: 'Convention Center', description: 'Explore the latest in robotics and smart home tech.' },
            { id: '4', type: 'Fashion', title: 'Winter Walkway', date: 'Aug 15, 2026', image: 'https://images.unsplash.com/photo-1539109132332-629854ad55aa?w=500', price: 0, location: 'Fashion Wing', description: 'Exclusive first look at the upcoming winter collections.' },
            { id: '5', type: 'Music', title: 'Jazz Night', date: 'Aug 20, 2026', image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500', price: 15, location: 'Roof Terrace', description: 'Evening of smooth jazz with artisanal appetizers.' }
        ];

        setEvents(mockEvents);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleBook = async (event) => {
        if (!userId) {
            alert('Please login to book tickets');
            return;
        }
        try {
            const ticketId = 'TKT-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            await axios.post('http://localhost:5000/api/tickets/book', {
                userId,
                eventId: event.id,
                eventTitle: event.title,
                price: event.price,
                ticketId: ticketId // Pass unique ticket ID
            });

            setBookedTicket({ ...event, ticketId, userName: userId });
            onAddNotification(`✓ Success! You've booked ${event.title}.`, 'booking');
        } catch (err) {
            console.error(err);
            alert('Booking failed. Please try again.');
        }
    };

    const filteredEvents = activeCategory === 'All'
        ? events
        : events.filter(e => e.type === activeCategory);

    return (
        <div className="fade-in p-2">
            {/* Ticket Modal */}
            {bookedTicket && (
                <div className="ticket-modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 5000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)'
                }}>
                    <div className="ticket-card fade-in-up" style={{
                        width: '380px', background: 'white', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
                    }}>
                        <div className="p-4 text-center" style={{ background: 'linear-gradient(45deg, #6366f1, #a855f7)', color: 'white' }}>
                            <div className="mb-2 small fw-bold text-uppercase tracking-widest opacity-75">Digital Event Pass</div>
                            <h4 className="fw-bold m-0">{bookedTicket.title}</h4>
                        </div>

                        <div className="p-4" style={{ position: 'relative' }}>
                            {/* Decorative punches */}
                            <div style={{ position: 'absolute', left: '-15px', top: '50%', transform: 'translateY(-50%)', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(0,0,0,0.9)', zIndex: 1 }}></div>
                            <div style={{ position: 'absolute', right: '-15px', top: '50%', transform: 'translateY(-50%)', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(0,0,0,0.9)', zIndex: 1 }}></div>
                            <div style={{ borderTop: '2px dashed #eee', margin: '0 0' }}></div>

                            <div className="text-center py-4">
                                <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${bookedTicket.ticketId}`}
                                    alt="QR Ticket"
                                    style={{ width: '180px', height: '180px', padding: '10px', border: '1px solid #eee', borderRadius: '15px' }}
                                />
                                <div className="mt-3 fw-bold text-dark" style={{ letterSpacing: '2px' }}>{bookedTicket.ticketId}</div>
                            </div>

                            <div style={{ borderTop: '2px dashed #eee', margin: '20px 0' }}></div>

                            <div className="row g-3">
                                <div className="col-6">
                                    <div className="small text-muted text-uppercase mb-1">Date</div>
                                    <div className="fw-bold text-dark">{bookedTicket.date}</div>
                                </div>
                                <div className="col-6">
                                    <div className="small text-muted text-uppercase mb-1">Time</div>
                                    <div className="fw-bold text-dark">07:00 PM</div>
                                </div>
                                <div className="col-6">
                                    <div className="small text-muted text-uppercase mb-1">Location</div>
                                    <div className="fw-bold text-dark">{bookedTicket.location}</div>
                                </div>
                                <div className="col-6">
                                    <div className="small text-muted text-uppercase mb-1">Price</div>
                                    <div className="fw-bold text-success">${bookedTicket.price}</div>
                                </div>
                            </div>

                            <button
                                className="btn btn-dark w-100 rounded-pill fw-bold py-3 mt-4"
                                onClick={() => setBookedTicket(null)}
                            >
                                CLOSE TICKET
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="d-flex justify-content-between align-items-end mb-5">
                <div>
                    <h1 className="fw-bold mb-1 text-white" style={{ fontSize: '2.5rem' }}>Mall Events</h1>
                    <p className="text-white-50">Discovery workshops, festivals, and exclusive sales.</p>
                </div>
                <div className="d-flex gap-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`btn btn-sm rounded-pill px-4 py-2 transition-all ${activeCategory === cat ? 'btn-primary shadow-lg' : 'btn-outline-secondary text-white-50'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="row g-4">
                {filteredEvents.map(event => (
                    <div key={event.id} className="col-md-6 col-lg-4">
                        <div className="glass-card h-100 border border-secondary overflow-hidden rounded-4 bg-dark transition-all hover-up" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ position: 'relative', height: '220px' }}>
                                <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{ position: 'absolute', top: 15, right: 15 }}>
                                    <span className="badge bg-primary rounded-pill px-3 py-2 shadow-lg">{event.type}</span>
                                </div>
                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', height: '80px' }}></div>
                            </div>

                            <div className="p-4 d-flex flex-column flex-grow-1">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <h4 className="fw-bold text-white m-0" style={{ fontSize: '1.4rem' }}>{event.title}</h4>
                                    <span className="fw-bold" style={{ color: '#fbbf24' }}>{event.price === 0 ? 'FREE' : `$${event.price}`}</span>
                                </div>
                                <p className="text-white-50 small mb-4" style={{ lineHeight: 1.6 }}>{event.description}</p>

                                <div className="mt-auto">
                                    <div className="d-flex align-items-center gap-3 text-white-50 small mb-4">
                                        <div className="px-3 py-2 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>📍 {event.location}</div>
                                        <div className="px-3 py-2 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>🗓️ {event.date}</div>
                                    </div>
                                    <button
                                        className="btn btn-primary w-100 rounded-pill fw-bold py-3 shadow-lg"
                                        onClick={() => handleBook(event)}
                                        style={{ background: 'linear-gradient(to right, #6366f1, #a855f7)', border: 'none', letterSpacing: '1px' }}
                                    >
                                        {event.price === 0 ? 'CLAIM FREE PASS' : 'GET TICKETS NOW'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredEvents.length === 0 && (
                    <div className="col-12 text-center py-5">
                        <div style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.5 }}>📭</div>
                        <h4 className="text-white fw-bold">No {activeCategory} events found</h4>
                        <p className="text-white-50">Check back later for new updates!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
