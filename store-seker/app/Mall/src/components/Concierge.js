import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './Chat.css';

const socket = io('http://localhost:5000', {
  transports: ['websocket'],
  reconnectionAttempts: 5,
  timeout: 10000
});

const Concierge = ({ userId, mallId, mallName, budget, onStatusChange }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const [status, setStatus] = useState('connecting');
  const [connError, setConnError] = useState(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleConnect = () => {
      setStatus('connected');
      setConnError(null);
      onStatusChange?.('connected');
      socket.emit('joinConcierge', { userId });
    };

    const handleConnectError = (err) => {
      setStatus('error');
      setConnError('Could not connect to AI server. Please ensure the backend is running.');
      onStatusChange?.('error');
      console.error('Socket connection error:', err);
    };

    const handleDisconnect = () => {
      setStatus('disconnected');
      onStatusChange?.('disconnected');
    };

    socket.on('connect', handleConnect);
    socket.on('connect_error', handleConnectError);
    socket.on('disconnect', handleDisconnect);

    // Listen for messages
    socket.on('receiveMessage', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    if (socket.connected) {
      setStatus('connected');
      socket.emit('joinConcierge', { userId });
    }

    return () => {
      socket.off('connect');
      socket.off('connect_error');
      socket.off('disconnect');
      socket.off('receiveMessage');
    };
  }, [userId, onStatusChange]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (input.trim()) {
      const userMessage = { role: 'user', text: input };
      setMessages(prev => [...prev, userMessage]);

      const messageData = {
        userId,
        message: input,
        mallId,
        mallName: mallName || 'Current Mall'
      };
      socket.emit('sendMessage', messageData);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {status !== 'connected' && (
          <div style={{
            padding: '5px 15px',
            background: status === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
            color: status === 'error' ? '#ef4444' : '#f59e0b',
            fontSize: '0.8rem',
            textAlign: 'center',
            borderBottom: '1px solid var(--glass-border)'
          }}>
            {status === 'connecting' ? '🔄 Connecting to AI...' :
              status === 'error' ? (
                <span>
                  ❌ {connError}
                  <button
                    onClick={() => socket.connect()}
                    style={{ marginLeft: '10px', background: 'none', border: 'none', color: 'inherit', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontWeight: 'bold' }}
                  >
                    Retry
                  </button>
                </span>
              ) : '⚠️ Disconnected'}
          </div>
        )}
        {messages.length === 0 && status === 'connected' && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🤖</div>
            <h3>AI Mall Concierge</h3>
            <p>Hi! I'm your personal shopping assistant. Ask me anything about {mallName || 'the mall'}, stores, or recommendations!</p>
            {budget && <p>Your budget: ${budget}</p>}
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`message-wrapper ${msg.role === 'user' ? 'user' : 'bot'}`}>
            <div className={`avatar ${msg.role === 'user' ? 'user' : 'bot'}`}>
              {msg.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className="bubble">
              {msg.text}
              {msg.payload && msg.payload.stores && (
                <div style={{ marginTop: '10px' }}>
                  {msg.payload.stores.slice(0, 3).map((store, idx) => (
                    <div key={idx} style={{ padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <strong>{store.name}</strong> - {store.category}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.6)' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about the mall..."
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              outline: 'none'
            }}
          />
          <button
            onClick={sendMessage}
            className="btn-primary"
            style={{ borderRadius: '20px', padding: '12px 20px' }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Concierge;