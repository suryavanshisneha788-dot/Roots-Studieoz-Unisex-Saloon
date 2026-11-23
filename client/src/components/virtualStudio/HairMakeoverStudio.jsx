import React, { useState, useRef } from 'react';
import { Sparkles, Scissors, Palette, ArrowLeftRight, Check } from 'lucide-react';

export const HairMakeoverStudio = ({ onDiscoverLook }) => {
  const [selectedLength, setSelectedLength] = useState('Medium Flow');
  const [selectedColor, setSelectedColor] = useState('Caramel Balayage');
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const lengths = [
    { name: 'Pixie & Crop', note: 'Textured edges & bold volume' },
    { name: 'Bob & Lob', note: 'Architectural precision & clean lines' },
    { name: 'Medium Flow', note: 'Dynamic face-framing movement' },
    { name: 'Long Luxe', note: 'Voluminous cascading layers' },
  ];

  const colors = [
    { name: 'Espresso Brunette', hex: '#1C1514', tone: 'Deep Neutral' },
    { name: 'Caramel Balayage', hex: '#875129', tone: 'Warm Honey Dimension' },
    { name: 'Champagne Honey', hex: '#CBB07B', tone: 'Sun-Kissed Luminescence' },
    { name: 'Soft Ash Slate', hex: '#6D5F54', tone: 'Cool Toned Elegance' },
    { name: 'Burgundy Velvet', hex: '#4F1521', tone: 'Rich Jewel Hue' },
  ];

  const handleSliderMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedX = Math.max(0, Math.min(x, rect.width));
    setSliderPos((clampedX / rect.width) * 100);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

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
          HAIR MAKEOVER <span className="gold-gradient-text">INSPIRATION</span>
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#A6A097', lineHeight: 1.6 }}>
          Explore hair silhouettes, bespoke color palettes, and real transformation comparisons before your styling consultation.
        </p>
      </div>

      {/* Main Hair Interactive Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left: Interactive Before & After Comparison Slider */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
              }}
            >
              TRANSFORMATION SPOTLIGHT
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                color: '#8E887E',
              }}
            >
              <ArrowLeftRight size={14} color="#C6A15B" />
              <span>Drag to compare</span>
            </div>
          </div>

          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            style={{
              position: 'relative',
              height: '420px',
              borderRadius: '3px',
              overflow: 'hidden',
              border: '1px solid rgba(198, 161, 91, 0.3)',
              cursor: 'ew-resize',
              userSelect: 'none',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* "After" Image (Underneath) */}
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
              alt="After ROOTS STUDIOS Styling Transformation"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.9) contrast(1.1)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                padding: '6px 14px',
                background: 'rgba(8, 8, 8, 0.85)',
                border: '1px solid #C6A15B',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 700,
                textTransform: 'uppercase',
                backdropFilter: 'blur(8px)',
              }}
            >
              AFTER ROOTS STYLING
            </div>

            {/* "Before" Image (Clipped by sliderPos) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${sliderPos}%`,
                overflow: 'hidden',
                borderRight: '2px solid #C6A15B',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80"
                alt="Before Styling Consultation"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  height: '100%',
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  maxWidth: 'none',
                  objectFit: 'cover',
                  filter: 'grayscale(25%) contrast(0.95)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  padding: '6px 14px',
                  background: 'rgba(8, 8, 8, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  color: '#EAE5D9',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(8px)',
                }}
              >
                NATURAL TEXTURE
              </div>
            </div>

            {/* Draggable Divider Handle */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: `${sliderPos}%`,
                transform: 'translate(-50%, -50%)',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#080808',
                border: '2px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C6A15B',
                boxShadow: '0 0 18px rgba(198, 161, 91, 0.6)',
                zIndex: 10,
                pointerEvents: 'none',
              }}
            >
              <ArrowLeftRight size={16} />
            </div>
          </div>
        </div>

        {/* Right: Interactive Length & Colour Selection Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Length Selector */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Scissors size={15} />
              <span>1. SELECT DESIRED HAIR LENGTH</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
              }}
            >
              {lengths.map((len) => {
                const isSelected = selectedLength === len.name;
                return (
                  <button
                    key={len.name}
                    onClick={() => setSelectedLength(len.name)}
                    style={{
                      padding: '16px 14px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.12)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '3px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: isSelected ? '0 0 20px rgba(198, 161, 91, 0.15)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>{len.name}</span>
                      {isSelected && <Check size={14} color="#C6A15B" />}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: '#8E887E',
                        fontSize: '0.72rem',
                        marginTop: '4px',
                      }}
                    >
                      {len.note}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colour Swatch Palette */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Palette size={15} />
              <span>2. SELECT COLOUR PALETTE</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {colors.map((c) => {
                const isSelected = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.12)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: c.hex,
                          border: '2px solid rgba(198, 161, 91, 0.4)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: isSelected ? '#C6A15B' : '#F8F6F0',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {c.name}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: '#8E887E',
                        fontSize: '0.72rem',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {c.tone}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onDiscoverLook(`Hair: ${selectedLength} in ${selectedColor}`)}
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
