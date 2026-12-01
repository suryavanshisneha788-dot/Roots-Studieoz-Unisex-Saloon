import React, { useState, useRef } from 'react';
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export const ServiceCardItem = ({ service, accentColor = '#C6A15B', onBookClick }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Smooth 3D tilt clamped to maximum 6 degrees
    const rotateX = Math.max(-6, Math.min(6, -((y - centerY) / centerY) * 6));
    const rotateY = Math.max(-6, Math.min(6, ((x - centerX) / centerX) * 6));

    setTransform(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -5px, 12px)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.22,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        backgroundColor: '#121212',
        border: '1px solid rgba(198, 161, 91, 0.2)',
        borderRadius: '3px',
        padding: '22px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '190px',
        transform,
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: glare.opacity > 0
          ? '0 18px 42px rgba(0, 0, 0, 0.85), 0 0 24px rgba(198, 161, 91, 0.2)'
          : '0 12px 30px rgba(0, 0, 0, 0.65)',
        cursor: 'default',
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
      }}
      className="service-card-item gold-border-glow"
    >
      {/* Dynamic 3D Glare Filter */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 241, 205, ${glare.opacity}) 0%, transparent 60%)`,
          pointerEvents: 'none',
          mixBlendMode: 'overlay',
          transition: 'opacity 0.2s ease',
        }}
      />

      {/* Subtle Champagne-Gold Border Spotlight */}
      <div
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius: 'inherit',
          padding: '1px',
          background: glare.opacity > 0
            ? `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(229, 199, 122, 0.65) 0%, rgba(198, 161, 91, 0.2) 50%, transparent 80%)`
            : 'transparent',
          pointerEvents: 'none',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          transition: 'opacity 0.25s ease',
        }}
      />

      {/* Top Tag & Decorative Accent */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              letterSpacing: '0.18em',
              fontWeight: 600,
              color: accentColor,
              textTransform: 'uppercase',
              backgroundColor: 'rgba(198, 161, 91, 0.08)',
              padding: '4px 10px',
              borderRadius: '2px',
              border: '1px solid rgba(198, 161, 91, 0.2)',
            }}
          >
            {service.tag}
          </span>
          <Sparkles size={14} color={accentColor} style={{ opacity: 0.7 }} />
        </div>

        {/* Service Title */}
        <h4
          className="service-card-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            letterSpacing: '0.06em',
            color: '#F8F6F0',
            fontWeight: 700,
            textTransform: 'uppercase',
            marginBottom: '10px',
            lineHeight: 1.25,
          }}
        >
          {service.name}
        </h4>

        {/* Service Description */}
        <p
          className="service-card-desc"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            color: '#A6A097',
            lineHeight: 1.65,
            letterSpacing: '0.01em',
          }}
        >
          {service.description}
        </p>
      </div>

      {/* Bottom Consultation Footnote */}
      <div
        className="service-card-footer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '14px',
          paddingTop: '10px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <span
          className="service-card-footnote"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            letterSpacing: '0.12em',
            color: '#8E887E',
            textTransform: 'uppercase',
          }}
        >
          Bespoke Consultation
        </span>
        <button
          onClick={onBookClick}
          style={{
            background: 'transparent',
            border: 'none',
            color: accentColor,
            fontFamily: 'var(--font-sans)',
            fontSize: '0.74rem',
            letterSpacing: '0.15em',
            fontWeight: 600,
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'gap 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
          onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
        >
          <span>Select</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
