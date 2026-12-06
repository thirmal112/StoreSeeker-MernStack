import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const Community = ({ username }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const room = 'General Mall Chat';

    useEffect(() => {
        socket.emit('joinCommunity', { room });

        socket.on('communityReceive', (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        return () => socket.off('communityReceive');
    }, []);

    const sendMessage = () => {
        if (input.trim()) {
            socket.emit('communityMessage', { room, message: input, user: username });
            setInput('');
        }
    };

    return (
        <div className="fade-in" style={{ height: '80vh', display: 'flex', flexDirection: 'column', background: '#f5f5f5' }}>
            <div style={{ padding: 15, background: 'white', borderBottom: '1px solid #ddd' }}>
                <h3 style={{ margin: 0 }}>👥 {room}</h3>
                <small>Connect with other shoppers!</small>
            </div>

            <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 15 }}>
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        alignSelf: msg.user === username ? 'flex-end' : 'flex-start',
                        maxWidth: '70%',
                        background: msg.user === username ? '#1a472a' : 'white',
                        color: msg.user === username ? 'white' : '#333',
                        padding: 10, borderRadius: 10,
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                    }}>
                        <strong style={{ fontSize: '0.8rem', display: 'block', marginBottom: 2 }}>{msg.user}</strong>
                        {msg.text}
                    </div>
                ))}
            </div>

            <div style={{ padding: 15, background: 'white', display: 'flex', gap: 10 }}>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    style={{ flex: 1, padding: 10, borderRadius: 20, border: '1px solid #ddd' }}
                />
                <button onClick={sendMessage} className="btn-explore" style={{ width: 'auto', borderRadius: 20 }}>Send</button>
            </div>
        </div>
    );
};

export default Community;
