import React, { useState } from 'react';
import { Sparkles, Heart, Palette, Check, CircleDot } from 'lucide-react';

export const NailArtStudio = ({ onDiscoverLook }) => {
  const [selectedShape, setSelectedShape] = useState('Almond');
  const [selectedColor, setSelectedColor] = useState('Champagne Nude');

  const shapes = [
    { name: 'Almond', desc: 'Slender, tapered contours elongating fingers' },
    { name: 'Coffin', desc: 'Tapered silhouette with a dramatic flat tip' },
    { name: 'Stiletto', desc: 'Sharp, audacious, high-fashion statement' },
    { name: 'Square', desc: 'Classic straight edges with crisp 90° corners' },
    { name: 'Oval', desc: 'Graceful, natural curvature for understated chic' },
    { name: 'Squoval', desc: 'Soft rounded corners on clean straight lines' },
  ];

  const nailColors = [
    { name: 'Champagne Nude', hex: '#D6C2A5', finish: 'Lustrous Sheen' },
    { name: 'Velvet Rouge', hex: '#5E1920', finish: 'Deep Opulent Gloss' },
    { name: 'Pure Pearl', hex: '#F2EDE4', finish: 'Iridescent Mineral' },
    { name: 'Obsidian Noir', hex: '#111111', finish: 'Matte & High-Gloss Duo' },
    { name: 'Frosted Rose', hex: '#D99B9B', finish: 'Soft Editorial Nude' },
    { name: 'Metallic Bronze', hex: '#9E7B35', finish: 'Burnished Gold Foil' },
  ];

  const designs = [
    {
      title: 'Minimalist Chrome Glaze',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80',
      style: 'Ultra-Fine Pearlized Pigment',
    },
    {
      title: 'Haute Gold Leaf Accents',
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80',
      style: 'Hand-Gilded Metallic Embellishment',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {/* Intro Subtitle */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.8rem',
            color: '#F8F6F0',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}
        >
          NAIL ART <span className="gold-gradient-text">STUDIO</span>
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#A6A097', lineHeight: 1.6 }}>
          Explore anatomical nail profiles, curated haute lacquers, and hand-painted bespoke art before your manicure session.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '40px',
          alignItems: 'start',
        }}
      >
        {/* Left: Design Gallery Showcase */}
        <div>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.74rem',
              letterSpacing: '0.2em',
              color: '#C6A15B',
              fontWeight: 600,
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '14px',
            }}
          >
            EDITORIAL NAIL GALLERY
          </span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {designs.map((d, i) => (
              <div
                key={i}
                style={{
                  position: 'relative',
                  height: '280px',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  backgroundColor: '#171717',
                }}
                className="gold-border-glow"
              >
                <img
                  src={d.image}
                  alt={d.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.85) contrast(1.1)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(8, 8, 8, 0.9) 0%, transparent 60%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: '#F8F6F0',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {d.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-sans)',
                      color: '#C6A15B',
                      fontSize: '0.72rem',
                      marginTop: '3px',
                    }}
                  >
                    {d.style}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Preview Pill Summary */}
          <div
            style={{
              marginTop: '20px',
              padding: '16px 20px',
              backgroundColor: '#141414',
              border: '1px solid rgba(198, 161, 91, 0.22)',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                CURRENT DISCOVERY PROFILE
              </div>
              <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1rem', fontWeight: 600, marginTop: '2px' }}>
                {selectedShape} Shape &bull; {selectedColor}
              </div>
            </div>
            <Sparkles size={18} color="#C6A15B" />
          </div>
        </div>

        {/* Right: Interactive Shape & Color Selectors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
          {/* Shape Selector */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              1. SELECT NAIL SHAPE
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '10px',
              }}
            >
              {shapes.map((s) => {
                const isSelected = selectedShape === s.name;
                return (
                  <button
                    key={s.name}
                    onClick={() => setSelectedShape(s.name)}
                    style={{
                      padding: '14px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.12)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '2px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>{s.name}</span>
                      {isSelected && <Check size={14} color="#C6A15B" />}
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', color: '#8E887E', fontSize: '0.7rem', marginTop: '3px' }}>
                      {s.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              2. SELECT NAIL COLOUR & FINISH
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {nailColors.map((nc) => {
                const isSelected = selectedColor === nc.name;
                return (
                  <button
                    key={nc.name}
                    onClick={() => setSelectedColor(nc.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.12)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: nc.hex,
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          color: isSelected ? '#C6A15B' : '#F8F6F0',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        {nc.name}
                      </div>
                      <div style={{ fontFamily: 'var(--font-sans)', color: '#8E887E', fontSize: '0.68rem' }}>
                        {nc.finish}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onDiscoverLook(`Nails: ${selectedShape} shape in ${selectedColor}`)}
            className="btn-gold"
            style={{ width: '100%', marginTop: '6px' }}
          >
            <Sparkles size={16} />
            <span>DISCOVER YOUR LOOK</span>
          </button>
        </div>
      </div>
    </div>
  );
};
