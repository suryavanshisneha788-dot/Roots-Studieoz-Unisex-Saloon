import React, { useState, useRef } from 'react';
import { useCinematicScroll } from '../../hooks/useCinematicScroll.js';
import '../../styles/cinematicAnimations.css';

/**
 * Reusable Cinematic Image Showcase Frame.
 * Features:
 * - Scroll-triggered curtain reveal mask
 * - 3D interactive mouse perspective tilt
 * - Luminous traveling perimeter golden border beam
 * - Single-pass & hover golden light sheen sweep
 */
export const CinematicImageFrame = ({
  src,
  alt,
  height = '500px',
  objectFit = 'cover',
  objectPosition = 'center',
  filter = 'brightness(0.95) contrast(1.05)',
  backgroundColor = '#080808',
  className = '',
  children,
}) => {
  const [containerRef, isRevealed] = useCinematicScroll(0.18);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hasSheened, setHasSheened] = useState(false);

  // Trigger sheen once when revealed
  if (isRevealed && !hasSheened) {
    setHasSheened(true);
  }

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D perspective tilt (+/- 3.2 degrees max)
    const rotateX = -((y - centerY) / centerY) * 3.2;
    const rotateY = ((x - centerX) / centerX) * 3.2;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`cinematic-image-wrapper ${className} ${isRevealed ? 'is-revealed' : ''}`.trim()}
      style={{
        position: 'relative',
        borderRadius: '3px',
        overflow: 'hidden',
        backgroundColor: backgroundColor || '#080808',
        border: isHovered
          ? '1px solid rgba(198, 161, 91, 0.65)'
          : '1px solid rgba(198, 161, 91, 0.3)',
        boxShadow: isHovered
          ? '0 30px 70px rgba(0, 0, 0, 0.9), 0 0 30px rgba(198, 161, 91, 0.22)'
          : '0 25px 60px rgba(0, 0, 0, 0.8)',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease',
        cursor: 'pointer',
      }}
    >
      {/* Luxury Curtain Reveal Image */}
      <img
        src={src}
        alt={alt}
        className={isRevealed && objectFit !== 'contain' ? 'cinematic-image-curtain' : ''}
        style={{
          width: '100%',
          height,
          objectFit,
          objectPosition,
          display: 'block',
          backgroundColor,
          filter,
          transform: isRevealed
            ? (objectFit === 'contain' ? 'none' : isHovered ? 'scale(1.04)' : 'scale(1)')
            : (objectFit === 'contain' ? 'none' : 'scale(1.08)'),
          clipPath: (isRevealed || objectFit === 'contain') ? 'none' : 'inset(8% 0% 8% 0%)',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease',
        }}
      />

      {/* Cinematic Golden Light Sheen Sweep Overlay */}
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'linear-gradient(115deg, transparent 40%, rgba(255, 244, 208, 0.32) 48%, rgba(198, 161, 91, 0.45) 52%, transparent 60%)',
          pointerEvents: 'none',
          transform: (hasSheened || isHovered) ? 'translate3d(100%, 0, 0) rotate(25deg)' : 'translate3d(-100%, 0, 0) rotate(25deg)',
          transition: isHovered ? 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 1.6s cubic-bezier(0.16, 1, 0.3, 1)',
          opacity: (hasSheened || isHovered) ? 0.85 : 0,
          zIndex: 3,
        }}
      />

      {/* Traveling Golden Perimeter Light Beam */}
      <div className="cinematic-border-beam-container">
        <div className="cinematic-border-beam" />
      </div>

      {/* Inner Children (scrims, badges, captions) */}
      {children}
    </div>
  );
};
