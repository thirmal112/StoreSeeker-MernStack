import React, { useState } from 'react';
import voiceService from '../services/VoiceService';

const VoiceButton = ({ text, ariaLabel = 'Hear information', buttonText = '🔊 Hear' }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (!voiceService.isSupported) {
      alert('Voice guidance not supported in your browser');
      return;
    }

    if (isSpeaking) {
      voiceService.stop();
      setIsSpeaking(false);
    } else {
      voiceService.speak(text, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false)
      });
    }
  };

  return (
    <button
      onClick={handleSpeak}
      aria-label={ariaLabel}
      title={isSpeaking ? 'Stop speaking' : 'Hear information'}
      style={{
        padding: '10px 15px',
        backgroundColor: isSpeaking ? '#e8b923' : '#1a472a',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        transition: 'all 0.3s ease',
        opacity: isSpeaking ? 0.9 : 1,
        animation: isSpeaking ? 'pulse 1s infinite' : 'none'
      }}
    >
      {buttonText}
    </button>
  );
};

export default VoiceButton;
