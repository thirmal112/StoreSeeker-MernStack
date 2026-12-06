import React, { useState } from 'react';

const Help = ({ onClose, onOpenChat }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const faqs = [
        { q: "How do I find a specific store?", a: "Go to the Home tab, select a Mall, and use the search bar to find your favorite brand." },
        { q: "How does AR Viewing work?", a: "Select a product in a store directory and click 'AR Trial' to see it in your space." },
        { q: "What are Rewards Points?", a: "You earn 5 points for every offer claimed and 10 points for every purchase." },
        { q: "Can I use Voice Navigation?", a: "Yes! Click the microphone icon in the header to start voice guided assistance." },
        { q: "How do I update my profile?", a: "Go to Settings (gear icon) in the sidebar to update your personal info and preferences." },
        { q: "Is indoor navigation accurate?", a: "Yes, we use Wi-Fi and Bluetooth positioning for sub-meter accuracy inside malls." }
    ];

    const filteredFaqs = faqs.filter(f =>
        f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.a.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setContactForm({ name: '', email: '', message: '' });
    };

    return (
        <div className="help-container fade-in p-2 p-lg-4" style={{ minHeight: '80vh', color: '#fff' }}>
            <div className="d-flex justify-content-between align-items-center mb-5">
                <div>
                    <h1 className="fw-bold mb-1" style={{ background: 'linear-gradient(45deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '2.5rem' }}>Help Hub</h1>
                    <p className="text-white-50">Intelligent assistance for your shopping journey.</p>
                </div>
                <button className="btn btn-outline-light rounded-pill px-4" onClick={onClose} style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                    ← Back to Experience
                </button>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    {/* FAQ Section */}
                    <div className="glass-card mb-4 p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                            <h4 className="fw-bold m-0">Frequently Asked Questions</h4>
                            <div className="search-box" style={{ position: 'relative', width: '300px' }}>
                                <input
                                    type="text"
                                    placeholder="Search help..."
                                    className="form-control bg-dark border-secondary text-white rounded-pill px-4"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}
                                />
                                <span style={{ position: 'absolute', right: 15, top: 7 }}>🔍</span>
                            </div>
                        </div>

                        <div className="faq-list" style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '10px' }}>
                            {filteredFaqs.length > 0 ? (
                                filteredFaqs.map((faq, i) => (
                                    <div key={i} className="faq-item mb-4 p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s' }}>
                                        <h6 className="fw-bold text-info mb-2">Q: {faq.q}</h6>
                                        <p className="text-white-50 m-0 small">{faq.a}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-5 text-white-50">No matching questions found. Try different keywords.</div>
                            )}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass-card p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <h4 className="fw-bold mb-4">Send us a Message</h4>
                        {isSubmitted ? (
                            <div className="alert alert-success rounded-4 p-4 text-center border-0" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                                <div style={{ fontSize: '2rem' }}>📧</div>
                                <h5 className="fw-bold">Message Sent!</h5>
                                <p className="mb-0">Our support team will get back to you within 2 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="form-control bg-dark border-secondary text-white rounded-3 py-2"
                                            required
                                            value={contactForm.name}
                                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="form-control bg-dark border-secondary text-white rounded-3 py-2"
                                            required
                                            value={contactForm.email}
                                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <textarea
                                            placeholder="Tell us what you need help with..."
                                            rows="4"
                                            className="form-control bg-dark border-secondary text-white rounded-3"
                                            required
                                            value={contactForm.message}
                                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                                        ></textarea>
                                    </div>
                                    <div className="col-12 text-end">
                                        <button className="btn btn-primary rounded-pill px-5 py-2 fw-bold" style={{ background: 'linear-gradient(to right, #6366f1, #a855f7)', border: 'none' }}>
                                            Submit Message
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="p-5 rounded-4 text-center mb-4 shadow-lg sticky-top" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', top: '100px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1.5rem', animation: 'bounce 2s infinite' }}>🤖</div>
                        <h3 className="fw-bold text-white mb-2">Live Concierge</h3>
                        <p className="text-white-80 mb-4 px-3">Need instant help? Talk to our AI-powered shopping assistant right now.</p>
                        <button
                            className="btn btn-light w-100 rounded-pill py-3 fw-bold shadow-lg transition-all"
                            style={{ background: '#fff', border: 'none', color: '#6366f1' }}
                            onClick={onOpenChat}
                        >
                            Open Shopping AI →
                        </button>
                    </div>

                    <div className="glass-card p-4 rounded-4 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div className="mb-3 d-flex justify-content-center">
                            <div className="p-3 rounded-circle bg-dark" style={{ width: '60px', height: '60px', border: '1px solid cyan' }}>📞</div>
                        </div>
                        <h5 className="fw-bold mb-2">Emergency Support</h5>
                        <p className="text-white-50 small mb-3">Available 24/7 for security or critical mall assistance.</p>
                        <h4 className="text-info fw-bold">1-800-SEEKER</h4>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }
                .faq-item:hover {
                    background: rgba(255,255,255,0.05) !important;
                    transform: translateX(5px);
                }
            `}</style>
        </div>
    );
};

export default Help;
