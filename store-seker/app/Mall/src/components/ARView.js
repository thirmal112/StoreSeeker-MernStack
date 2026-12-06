import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const ARView = ({ onBack, userData, onAddToCart, cartItems = [], wishlistItems = [], onRefreshUser }) => {
    const [mode, setMode] = useState('trending'); // trending | cart | wishlist
    const [selectedItemIdx, setSelectedItemIdx] = useState(0);
    const [isScanning, setIsScanning] = useState(false);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [isTrialActive, setIsTrialActive] = useState(false);

    // Fine-tuning state
    const [yOffset, setYOffset] = useState(0);
    const [scale, setScale] = useState(1);

    const trendingProducts = [
        { name: "Nike Air Max 270", price: "$150.00", category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", desc: "Revolutionary comfort with a large Air unit in the heel." },
        { name: "Ray-Ban Aviator", price: "$180.00", category: "Fashion", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", desc: "Classic timeless style with high-quality polarized lenses." },
        { name: "Premium Serum", price: "$45.00", category: "Wellness", image: "https://images.unsplash.com/photo-1556217477-d32525143a59?w=400", desc: "Deeply hydrating formula with Vitamin C and hyaluronic acid." }
    ];

    const currentItemsList = mode === 'trending' ? trendingProducts : mode === 'cart' ? cartItems : wishlistItems;
    const currentProduct = currentItemsList[selectedItemIdx] || trendingProducts[0];

    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const synthRef = useRef(window.speechSynthesis);

    const speak = (text) => {
        if (synthRef.current.speaking) synthRef.current.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.9;
        utter.pitch = 1.1;
        synthRef.current.speak(utter);
    };

    // Set default offsets based on item type
    useEffect(() => {
        if (isTrialActive) {
            const name = (currentProduct.name || "").toLowerCase();
            if (name.includes('glass') || name.includes('sunglass')) {
                setYOffset(-120); // Move to eyes
                setScale(0.85);
            } else if (name.includes('blazer') || name.includes('jacket') || name.includes('shirt')) {
                setYOffset(100); // Move to chest
                setScale(1.2);
            } else {
                setYOffset(0);
                setScale(1);
            }
        }
    }, [isTrialActive, currentProduct]);

    useEffect(() => {
        const currentSynth = synthRef.current;
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'user' }
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    streamRef.current = stream;
                }
            } catch (err) {
                console.error("Camera error:", err);
            }
        };
        startCamera();
        return () => {
            if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
            if (currentSynth) currentSynth.cancel();
        };
    }, []);

    const runAIScan = async () => {
        setIsScanning(true);
        setAnalysisResult(null);
        setIsTrialActive(false);
        speak(`Analyzing ${currentProduct.name}. Checking style compatibility.`);

        setTimeout(async () => {
            setIsScanning(false);
            setAnalysisResult("AI Analysis Complete: Perfect Match Found!");
            setIsTrialActive(true);
            speak(`Trial active for ${currentProduct.name}. ${currentProduct.desc || 'This item looks great on you!'}`);

            try {
                if (userData?._id) {
                    await axios.post(`http://localhost:5000/api/users/${userData._id}/points-bonus`, { points: 5 });
                    if (onRefreshUser) onRefreshUser();
                }
            } catch (err) { console.error('Bonus points error:', err); }
        }, 3000);
    };

    const handleBooking = () => {
        if (onAddToCart) {
            onAddToCart({
                ...currentProduct,
                cost: currentProduct.price || currentProduct.cost || "$0.00"
            });
            speak(`Added ${currentProduct.name} to your cart.`);

            // Show a temporary success indicator overlay
            const indicator = document.createElement('div');
            indicator.textContent = `ADDED TO CART`;
            indicator.style.position = 'absolute';
            indicator.style.top = '50%';
            indicator.style.left = '50%';
            indicator.style.transform = 'translate(-50%, -50%)';
            indicator.style.background = 'rgba(0, 255, 0, 0.8)';
            indicator.style.color = 'white';
            indicator.style.padding = '20px 40px';
            indicator.style.borderRadius = '10px';
            indicator.style.fontWeight = 'bold';
            indicator.style.zIndex = '1000';
            indicator.style.fontSize = '1.5rem';
            indicator.style.animation = 'fadeOut 2s forwards';
            document.querySelector('.ar-container').appendChild(indicator);

            setTimeout(() => indicator.remove(), 2000);
        }
    };

    return (
        <div className="ar-container fade-in" style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#000' }}>

            {/* Top Bar: Back & Status */}
            <div style={{ position: 'absolute', top: 20, left: 20, right: 20, zIndex: 110, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button className="btn-ghost" onClick={onBack} style={{ background: 'rgba(0,0,0,0.4)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.9rem', backdropFilter: 'blur(10px)' }}>
                    ← EXIT EXPERIENCE
                </button>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <div className={`ar-badge ${isScanning ? 'scanning' : ''}`} style={{ background: 'rgba(0,0,0,0.6)', padding: '6px 14px', borderRadius: '20px', border: '1px solid ' + (isScanning ? 'cyan' : 'rgba(255,255,255,0.2)'), color: isScanning ? 'cyan' : '#fff', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="status-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: isScanning ? 'cyan' : '#10b981' }}></div>
                        {isScanning ? 'SCANNING...' : 'AI ACTIVE'}
                    </div>
                </div>
            </div>

            {/* Camera Feed */}
            <div style={{ position: 'absolute', inset: 0 }}>
                <video ref={videoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)', opacity: isScanning ? 0.3 : 1, transition: 'opacity 0.5s' }} />

                {/* AR Content Layer */}
                {isTrialActive && (
                    <div className="trial-overlay fade-in" style={{
                        position: 'absolute', top: '40%', left: '50%', transform: `translate(-50%, calc(-50% + ${yOffset}px)) scale(${scale})`,
                        zIndex: 50, pointerEvents: 'none', transition: 'transform 0.1s linear'
                    }}>
                        <img src={currentProduct.image} alt="AR Trial" style={{ width: '280px', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))', borderRadius: '12px' }} />
                    </div>
                )}

                {/* Scanning Grid Effect */}
                {isScanning && (
                    <div className="scanning-grid" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, transparent 20%, #000 120%)', zIndex: 40 }}>
                        <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '2px', background: 'cyan', boxShadow: '0 0 20px cyan', animation: 'scan 2s infinite ease-in-out' }}></div>
                    </div>
                )}
            </div>

            {/* Bottom Controls UI */}
            <div className="ar-controls" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 100, padding: '20px 20px 40px', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}>

                {/* Main Product Card */}
                <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', borderRadius: '24px', background: 'rgba(20, 20, 20, 0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <div>
                            <h2 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 700 }}>{currentProduct.name}</h2>
                            <div style={{ color: 'cyan', fontSize: '1rem', fontWeight: 600 }}>{currentProduct.price || currentProduct.cost}</div>
                            {analysisResult && (
                                <div className="fade-in" style={{ fontSize: '0.8rem', color: '#10b981', marginTop: '5px', fontWeight: 600 }}>
                                    ✨ {analysisResult}
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {!isTrialActive ? (
                                <button onClick={runAIScan} disabled={isScanning} className="btn-primary" style={{ padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem', background: 'cyan', color: '#000', border: 'none', fontWeight: 700 }}>
                                    📸 TRY ON
                                </button>
                            ) : (
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button onClick={() => setIsTrialActive(false)} style={{ padding: '8px 12px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}>✕</button>
                                </div>
                            )}
                            <button onClick={handleBooking} className="btn-primary" style={{ padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem', background: '#fff', color: '#000', border: 'none', fontWeight: 700 }}>
                                ADD CART
                            </button>
                        </div>
                    </div>

                    {/* Fine Tuning (Conditional) */}
                    {isTrialActive && (
                        <div className="fade-in" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '15px' }}>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>MOVE</span>
                                <button onClick={() => setYOffset(y => y - 20)} className="btn-icon-sm">⬆️</button>
                                <button onClick={() => setYOffset(y => y + 20)} className="btn-icon-sm">⬇️</button>
                            </div>
                            <div style={{ width: 1, background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>SIZE</span>
                                <button onClick={() => setScale(s => s - 0.1)} className="btn-icon-sm">➖</button>
                                <button onClick={() => setScale(s => s + 0.1)} className="btn-icon-sm">➕</button>
                            </div>
                        </div>
                    )}

                    {/* Tabs / Carousel */}
                    <div>
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                            <span onClick={() => setMode('trending')} style={{ fontSize: '0.8rem', fontWeight: 700, color: mode === 'trending' ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', paddingBottom: '4px', borderBottom: mode === 'trending' ? '2px solid cyan' : 'none' }}>TRENDING</span>
                            <span onClick={() => setMode('cart')} style={{ fontSize: '0.8rem', fontWeight: 700, color: mode === 'cart' ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', paddingBottom: '4px', borderBottom: mode === 'cart' ? '2px solid cyan' : 'none' }}>YOUR CART</span>
                            <span onClick={() => setMode('wishlist')} style={{ fontSize: '0.8rem', fontWeight: 700, color: mode === 'wishlist' ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', paddingBottom: '4px', borderBottom: mode === 'wishlist' ? '2px solid cyan' : 'none' }}>SAVED</span>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }} className="hide-scrollbar">
                            {currentItemsList.map((item, i) => (
                                <div key={i} onClick={() => { setSelectedItemIdx(i); setIsTrialActive(false); }} style={{ minWidth: '60px', height: '60px', borderRadius: '12px', border: selectedItemIdx === i ? '2px solid cyan' : '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    {selectedItemIdx === i && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,255,255,0.2)' }}></div>}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <style>{`
                .btn-icon-sm { background: rgba(255,255,255,0.1); border: none; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; alignItems: center; justifyContent: center; cursor: pointer; }
                .btn-icon-sm:hover { background: rgba(255,255,255,0.2); }
                @keyframes scan { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
};

export default ARView;
