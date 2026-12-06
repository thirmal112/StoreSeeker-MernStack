import React, { useState, useEffect } from 'react';

// Helper to get a working placeholder image based on mall/store name
const getPlaceholderImage = (name = '') => {
  // Use Picsum Photos for reliable placeholder images (more reliable than Unsplash Source API)
  // Generate a consistent image based on name hash
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return `https://picsum.photos/seed/${hash}/400/300`;
};

const ImageWithFallback = ({
  src,
  alt,
  fallbackSrc = null, // Will use placeholder instead
  style = {},
  className = '',
  onError,
  onLoad,
  ...props
}) => {
  // Use placeholder if no src or if src looks like a broken Wikipedia URL
  const effectiveFallback = fallbackSrc || getPlaceholderImage(alt);
  
  // Check if src is a broken Wikipedia URL (contains wikimedia but likely 404)
  const isBrokenWikipediaUrl = src && src.includes('wikimedia.org') && src.includes('wikipedia/commons');
  
  // If it's a broken Wikipedia URL, use placeholder immediately
  const initialSrc = (src && !isBrokenWikipediaUrl) ? src : effectiveFallback;
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [hasError, setHasError] = useState(!src || isBrokenWikipediaUrl);
  const [isLoading, setIsLoading] = useState(!!src && !isBrokenWikipediaUrl);
  
  // Reset when src changes
  useEffect(() => {
    const isBroken = src && src.includes('wikimedia.org') && src.includes('wikipedia/commons');
    if (src && !isBroken) {
      // Reset error state and set new image source
      setHasError(false);
      setImgSrc(src);
      setIsLoading(true);
    } else {
      // No src provided or broken Wikipedia URL, use fallback
      setHasError(true);
      setImgSrc(effectiveFallback);
      setIsLoading(false);
    }
  }, [src, effectiveFallback]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(effectiveFallback);
      setIsLoading(false);
      if (onError) onError();
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    if (onLoad) onLoad();
  };

  return (
    <div style={{ position: 'relative', ...style }}>
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f8f9fa',
            borderRadius: style.borderRadius || '8px',
            zIndex: 1
          }}
        >
          <div style={{
            fontSize: '24px',
            color: '#6c757d',
            animation: 'pulse 1.5s ease-in-out infinite'
          }}>
            ⏳
          </div>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        className={className}
        crossOrigin="anonymous"
        onError={handleError}
        onLoad={handleLoad}
        style={{
          ...style,
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out'
        }}
        {...props}
      />
      {hasError && (
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            color: '#6c757d',
            border: '1px solid #dee2e6'
          }}
        >
          🔁
        </div>
      )}
    </div>
  );
};

export default ImageWithFallback;
