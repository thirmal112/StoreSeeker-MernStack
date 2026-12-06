// Voice Service for Text-to-Speech functionality using Web Speech API
class VoiceService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.isSupported = this.synth !== null && typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.isSpeaking = false;
    this.currentUtterance = null;
    this.voices = [];

    if (this.isSupported) {
      // Load available voices
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
      this.loadVoices();
    }
  }

  loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  speak(text, options = {}) {
    if (!this.isSupported) {
      console.warn('Speech synthesis is not supported in this browser');
      return;
    }

    // Cancel any ongoing speech
    if (this.isSpeaking) {
      this.stop();
    }

    const {
      rate = 1,
      pitch = 1,
      volume = 1,
      language = 'en-US',
      voiceIndex = 0,
      onStart,
      onEnd,
      onError
    } = options;

    try {
      this.currentUtterance = new SpeechSynthesisUtterance(text);

      // Set properties
      this.currentUtterance.rate = Math.max(0.5, Math.min(2, rate)); // Clamp between 0.5 and 2
      this.currentUtterance.pitch = Math.max(0.5, Math.min(2, pitch)); // Clamp between 0.5 and 2
      this.currentUtterance.volume = Math.max(0, Math.min(1, volume)); // Clamp between 0 and 1
      this.currentUtterance.lang = language;

      // Set voice if available
      if (this.voices.length > 0 && voiceIndex < this.voices.length) {
        this.currentUtterance.voice = this.voices[voiceIndex];
      }

      // Event handlers
      this.currentUtterance.onstart = () => {
        this.isSpeaking = true;
        if (onStart) onStart();
      };

      this.currentUtterance.onend = () => {
        this.isSpeaking = false;
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      this.currentUtterance.onerror = (event) => {
        this.isSpeaking = false;
        // Only log non-interrupted errors (interrupted is normal when user navigates)
        if (event.error !== 'interrupted') {
          console.error('Speech synthesis error:', event.error);
        }
        if (onError) onError(event.error);
      };

      // Speak the text
      this.synth.speak(this.currentUtterance);
    } catch (error) {
      console.error('Error initiating speech:', error);
      if (onError) onError(error);
    }
  }

  stop() {
    if (this.synth && this.isSupported) {
      this.synth.cancel();
      this.isSpeaking = false;
      this.currentUtterance = null;
    }
  }

  speakStoreInfo(store) {
    if (!store) return;

    const storeInfo = `
      Welcome to ${store.name}.
      Category: ${store.category}.
      Located at ${store.floor}, ${store.section}.
      Rating: ${store.rating} stars with ${store.reviews} reviews.
      Store hours: ${store.hours}.
      Currently ${store.isOpen ? 'open' : 'closed'}.
      Contact: ${store.contact}.
      Description: ${store.description || 'No description available'}.
    `;

    this.speak(storeInfo.replace(/\s+/g, ' ').trim(), {
      rate: 0.95,
      pitch: 1,
      language: 'en-US'
    });
  }

  speakDirections(store) {
    if (!store) return;

    const directions = `
      Here are directions to ${store.name}.
      ${store.directions}.
      The store is located on the ${store.floor} in the ${store.section}.
    `;

    this.speak(directions.replace(/\s+/g, ' ').trim(), {
      rate: 0.9,
      pitch: 1.05,
      language: 'en-US'
    });
  }

  speakItemInfo(item) {
    if (!item) return;

    const itemInfo = `
      ${item.name}.
      Price: ${item.cost}.
      Description: ${item.description || 'No description available'}.
    `;

    this.speak(itemInfo.replace(/\s+/g, ' ').trim(), {
      rate: 1,
      pitch: 1,
      language: 'en-US'
    });
  }

  speakConfirmation(message) {
    this.speak(message, {
      rate: 1.1,
      pitch: 1.2,
      volume: 1,
      language: 'en-US'
    });
  }

  speakCartSummary(items, total) {
    if (!items || items.length === 0) {
      this.speak('Your cart is empty.', {
        rate: 1,
        pitch: 1.1
      });
      return;
    }

    const itemList = items
      .map(item => `${item.name} at ${item.cost}`)
      .join(', ');

    const summary = `
      Your cart contains ${items.length} items.
      ${itemList}.
      Total amount: ${total}.
    `;

    this.speak(summary.replace(/\s+/g, ' ').trim(), {
      rate: 0.95,
      pitch: 1,
      language: 'en-US'
    });
  }

  getVoices() {
    return this.voices;
  }

  setVoice(voiceIndex) {
    if (voiceIndex >= 0 && voiceIndex < this.voices.length) {
      return this.voices[voiceIndex];
    }
    return null;
  }

  // Helper method to announce page regions for accessibility
  announceRegion(title, content) {
    const announcement = `${title}. ${content}`;
    this.speak(announcement, { rate: 1, pitch: 1 });
  }

  // Announce navigation
  announceNavigation(location, instruction) {
    const message = `You are now in ${location}. ${instruction}`;
    this.speak(message, { rate: 0.95, pitch: 1.05 });
  }

  // New Ultra-Accessibility Methods
  speakSlowly(text, onEnd) {
    this.speak(text, {
      rate: 0.8, // Slower for clarity
      pitch: 1.1, // Slightly higher pitch for focus
      onEnd
    });
  }

  promptSelection(type) {
    const text = type === 'mall'
      ? "Welcome! Please touch a mall card to select where you want to go. I will wait for you."
      : "Great choice! Now, please touch a store card to see how to get there.";
    this.speakSlowly(text);
  }

  announceArrival(storeName) {
    this.speak(`You have arrived at ${storeName}. I hope you have a great time!`, {
      rate: 0.9,
      pitch: 1.2
    });
  }
}

// Create singleton instance
const voiceService = new VoiceService();

export default voiceService;
