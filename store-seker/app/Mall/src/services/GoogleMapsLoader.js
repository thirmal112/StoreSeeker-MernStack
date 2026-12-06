// Dynamically load Google Maps JS API
const DEFAULT_API = 'REPLACE_WITH_YOUR_API_KEY';

function getApiKey() {
  // Prefer environment variable from build: REACT_APP_GOOGLE_MAPS_API_KEY
  if (typeof process !== 'undefined' && process.env && process.env.REACT_APP_GOOGLE_MAPS_API_KEY) {
    return process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
  }
  // Next, check window global (can be injected in index.html)
  if (typeof window !== 'undefined' && window.__GOOGLE_MAPS_API_KEY) {
    return window.__GOOGLE_MAPS_API_KEY;
  }
  return DEFAULT_API;
}

export function loadGoogleMaps(apiKey) {
  const key = apiKey || getApiKey();
  if (!key || key === DEFAULT_API) {
    console.warn('Google Maps API key not provided. Set REACT_APP_GOOGLE_MAPS_API_KEY or window.__GOOGLE_MAPS_API_KEY.');
  }

  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject(new Error('No window object'));
    if (window.google && window.google.maps) return resolve(window.google);

    const callbackName = '__gmapsInitCb' + Date.now();
    window[callbackName] = () => {
      resolve(window.google);
      try { delete window[callbackName]; } catch (e) { }
    };

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places,visualization&callback=${callbackName}`;
    script.async = true;
    script.defer = true;
    script.onload = () => { /* handled by callback */ };
    script.onerror = (err) => reject(err || new Error('Google Maps failed to load'));
    document.head.appendChild(script);
  });
}

export default { loadGoogleMaps };
