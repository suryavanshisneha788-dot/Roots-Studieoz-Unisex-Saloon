import React, { useState, useRef } from 'react';
import { Sparkles, Scissors, Palette, ArrowLeftRight, Check, Flame, Award } from 'lucide-react';

export const HairMakeoverStudio = ({ onDiscoverLook }) => {
  const [selectedLength, setSelectedLength] = useState('Medium Flow');
  const [selectedColor, setSelectedColor] = useState('Caramel Balayage');
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  // Before & After Transformation state
  const [activeTransIndex, setActiveTransIndex] = useState(0);
  const [transSliderPos, setTransSliderPos] = useState(50);
  const [isTransHovered, setIsTransHovered] = useState(false);
  const transContainerRef = useRef(null);
  const isTransDragging = useRef(false);

  const transformations = [
    {
      id: 'haircut',
      category: 'HAIRCUT TRANSFORMATION',
      title: 'PRECISION ARCHITECTURAL CUT',
      tag: 'MASTER PRECISION',
      desc: 'Transitioning from unshaped split ends to sharp structural French layers with immaculate weight distribution, fluid movement, and natural face-framing symmetry.',
      beforeImg: '/images/transformations/haircut-before.jpg',
      afterImg: '/images/transformations/haircut-after.jpg',
      beforeLabel: 'BEFORE: DULL & UNEVEN BRUNETTE',
      afterLabel: 'AFTER: GLOSSY LAYERED CUT',
      specs: [
        { label: 'Technique', val: 'Point Cutting & Face Frame' },
        { label: 'Styling Ritual', val: 'Botanical Heat Shield Blowout' },
        { label: 'Finish Profile', val: 'Glass Hair High-Gloss Polish' },
      ],
    },
    {
      id: 'color',
      category: 'HAIR COLOUR TRANSFORMATION',
      title: 'CHAMPAGNE BALAYAGE & MELT',
      tag: 'BESPOKE COLOUR',
      desc: 'Revitalizing faded, flat brassy tones into a multi-dimensional caramel & honey balayage with seamless root diffusion and sun-drenched radiance.',
      beforeImg: '/images/transformations/hair-color-before.jpg',
      afterImg: '/images/transformations/hair-color-after.jpg',
      beforeLabel: 'BEFORE: FLAT DARK BRUNETTE',
      afterLabel: 'AFTER: RICH CARAMEL BALAYAGE',
      specs: [
        { label: 'Formulation', val: 'Ammonia-Free Bond Multiplier' },
        { label: 'Color Family', val: 'Warm Honey & Toasted Caramel' },
        { label: 'Longevity', val: '16-Week Low-Maintenance Wear' },
      ],
    },
    {
      id: 'makeover',
      category: 'HAIR MAKEOVER TRANSFORMATION',
      title: 'COUTURE HOLLYWOOD WAVES',
      tag: 'FULL MAKEOVER',
      desc: 'A complete celebratory styling transformation elevating limp, frizzy texture into sculpted red-carpet waves with mirror reflection and 18-hour hold.',
      beforeImg: '/images/transformations/hair-makeover-before.jpg',
      afterImg: '/images/transformations/hair-makeover-after.jpg',
      beforeLabel: 'BEFORE: FRIZZY & UNTAMED',
      afterLabel: 'AFTER: SMOOTH, SILKY & SHINY',
      specs: [
        { label: 'Treatment', val: 'Keratin Deep Moisture Infusion' },
        { label: 'Sculpt Style', val: 'Couture Hollywood Undone Waves' },
        { label: 'Durability', val: 'Humidity-Proof Studio Hold' },
      ],
    },
  ];

  const currentTrans = transformations[activeTransIndex] || transformations[0];

  const handleTransSliderMove = (clientX) => {
    if (!transContainerRef.current) return;
    const rect = transContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedX = Math.max(0, Math.min(x, rect.width));
    setTransSliderPos((clampedX / rect.width) * 100);
  };

  const handleTransPointerDown = (e) => {
    isTransDragging.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
    handleTransSliderMove(e.clientX);
  };

  const handleTransPointerMove = (e) => {
    if (!isTransDragging.current) return;
    handleTransSliderMove(e.clientX);
  };

  const handleTransPointerUp = (e) => {
    isTransDragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handleBookTransformation = (trans) => {
    if (onDiscoverLook) {
      onDiscoverLook(`Transformation: ${trans.title}`);
    }
    const el = document.querySelector('#book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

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
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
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
              alt="After ROOTS STUDIEOZ Styling Transformation"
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

      {/* ===================================================================
          BEFORE & AFTER TRANSFORMATION SUBSECTION
          Dedicated Hairstyle Transformation Showcase with Interactive Slider
          =================================================================== */}
      <div
        style={{
          marginTop: '20px',
          paddingTop: '40px',
          borderTop: '1px solid rgba(198, 161, 91, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        {/* Subsection Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              color: '#C6A15B',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '10px',
            }}
          >
            <Sparkles size={14} />
            <span>AUTHENTIC SALOON ARTISTRY</span>
          </div>

          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.4rem, 3.2vw, 2rem)',
              color: '#F8F6F0',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            BEFORE &amp; AFTER <span className="gold-gradient-text">TRANSFORMATIONS</span>
          </h4>

          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: '#A6A097', lineHeight: 1.6 }}>
            Drag the comparison slider to reveal the craftsmanship behind our haircutting, dimensional balayage colouring, and bespoke styling makeovers.
          </p>
        </div>

        {/* Transformation Category Selector Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          {transformations.map((trans, idx) => {
            const isSelected = activeTransIndex === idx;
            return (
              <button
                key={trans.id}
                onClick={() => {
                  setActiveTransIndex(idx);
                  setTransSliderPos(50);
                }}
                style={{
                  padding: '12px 22px',
                  backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.16)' : '#141414',
                  color: isSelected ? '#C6A15B' : '#EAE5D9',
                  border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.76rem',
                  letterSpacing: '0.14em',
                  fontWeight: isSelected ? 700 : 500,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isSelected ? '0 0 20px rgba(198, 161, 91, 0.2)' : 'none',
                }}
              >
                {trans.category}
              </button>
            );
          })}
        </div>

        {/* Transformation Interactive Showcase (2-Column Grid) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '36px',
            backgroundColor: '#101010',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '3px',
            overflow: 'hidden',
            boxShadow: '0 25px 55px rgba(0, 0, 0, 0.85)',
          }}
        >
          {/* Left: Interactive Draggable Comparison Slider */}
          <div style={{ position: 'relative', minHeight: '440px' }}>
            <style>{`
              @keyframes goldHandleGlow {
                0%, 100% {
                  box-shadow: 0 0 16px rgba(198, 161, 91, 0.6), 0 0 32px rgba(198, 161, 91, 0.25);
                  border-color: #C6A15B;
                }
                50% {
                  box-shadow: 0 0 28px rgba(229, 199, 122, 0.95), 0 0 50px rgba(198, 161, 91, 0.5);
                  border-color: #F8E2A0;
                }
              }
              @keyframes handleShine {
                0% {
                  transform: translateX(-180%) skewX(-20deg);
                }
                35%, 100% {
                  transform: translateX(250%) skewX(-20deg);
                }
              }
              @keyframes transImageReveal {
                from {
                  opacity: 0.82;
                  transform: scale(0.994);
                }
                to {
                  opacity: 1;
                  transform: scale(1);
                }
              }
            `}</style>

            <div
              ref={transContainerRef}
              onPointerDown={handleTransPointerDown}
              onPointerMove={handleTransPointerMove}
              onPointerUp={handleTransPointerUp}
              onPointerCancel={handleTransPointerUp}
              onMouseDown={handleTransMouseDown}
              onMouseMove={handleTransMouseMove}
              onMouseUp={handleTransMouseUp}
              onMouseLeave={() => {
                handleTransMouseUp();
                setIsTransHovered(false);
              }}
              onTouchStart={(e) => {
                if (e.touches.length > 0) handleTransSliderMove(e.touches[0].clientX);
              }}
              onTouchMove={handleTransTouchMove}
              onMouseEnter={() => setIsTransHovered(true)}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minHeight: '460px',
                cursor: 'ew-resize',
                userSelect: 'none',
                touchAction: 'none',
                overflow: 'hidden',
                transform: isTransHovered ? 'scale(1.018)' : 'scale(1)',
                transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}
            >
              {/* "After" Image (Underneath) */}
              <img
                key={`after-${currentTrans.id}`}
                src={currentTrans.afterImg}
                alt={`${currentTrans.title} - After Transformation`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.98) contrast(1.05)',
                  animation: 'transImageReveal 0.45s ease',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  padding: '7px 16px',
                  background: 'rgba(8, 8, 8, 0.88)',
                  border: '1px solid #C6A15B',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.18em',
                  color: '#C6A15B',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(8px)',
                  zIndex: 5,
                  pointerEvents: 'none',
                }}
              >
                {currentTrans.afterLabel}
              </div>

              {/* "Before" Image (Clipped precisely on top) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  clipPath: `polygon(0 0, ${transSliderPos}% 0, ${transSliderPos}% 100%, 0 100%)`,
                  WebkitClipPath: `polygon(0 0, ${transSliderPos}% 0, ${transSliderPos}% 100%, 0 100%)`,
                  zIndex: 4,
                  pointerEvents: 'none',
                }}
              >
                <img
                  key={`before-${currentTrans.id}`}
                  src={currentTrans.beforeImg}
                  alt={`${currentTrans.title} - Before Consultation`}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: 'brightness(0.95) contrast(0.98)',
                    animation: 'transImageReveal 0.45s ease',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    padding: '7px 16px',
                    background: 'rgba(8, 8, 8, 0.88)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '2px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.18em',
                    color: '#EAE5D9',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    backdropFilter: 'blur(8px)',
                    pointerEvents: 'none',
                  }}
                >
                  {currentTrans.beforeLabel}
                </div>
              </div>

              {/* Glowing Divider Line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${transSliderPos}%`,
                  width: '2px',
                  backgroundColor: '#C6A15B',
                  boxShadow: '0 0 12px rgba(198, 161, 91, 0.85), 0 0 24px rgba(198, 161, 91, 0.45)',
                  transform: 'translateX(-50%)',
                  zIndex: 6,
                  pointerEvents: 'none',
                }}
              />

              {/* Draggable Divider Handle with Glow & Shine Animation */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: `${transSliderPos}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#080808',
                  border: '2px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  zIndex: 10,
                  pointerEvents: 'none',
                  animation: 'goldHandleGlow 3s ease-in-out infinite',
                  overflow: 'hidden',
                }}
              >
                {/* Subtle Shine Animation Layer */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.65) 50%, transparent 100%)',
                    animation: 'handleShine 3.2s infinite cubic-bezier(0.4, 0, 0.2, 1)',
                    pointerEvents: 'none',
                  }}
                />
                <ArrowLeftRight size={17} style={{ position: 'relative', zIndex: 2 }} />
              </div>

              {/* Bottom Instructions Tip */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '6px 14px',
                  background: 'rgba(8, 8, 8, 0.82)',
                  border: '1px solid rgba(198, 161, 91, 0.3)',
                  borderRadius: '20px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.14em',
                  color: '#D4AF37',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  pointerEvents: 'none',
                  zIndex: 7,
                  backdropFilter: 'blur(8px)',
                }}
              >
                &larr; Drag Slider to Reveal Transformation &rarr;
              </div>
            </div>
          </div>

          {/* Right: Transformation Artistry & Specification Details */}
          <div
            style={{
              padding: '36px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <div>
              {/* Tag & Title */}
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  color: '#C6A15B',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                {currentTrans.tag}
              </span>

              <h5
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  color: '#F8F6F0',
                  letterSpacing: '0.06em',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  marginBottom: '14px',
                  lineHeight: 1.25,
                }}
              >
                {currentTrans.title}
              </h5>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.88rem',
                  color: '#A6A097',
                  lineHeight: 1.7,
                  marginBottom: '26px',
                }}
              >
                {currentTrans.desc}
              </p>

              {/* 3 Key Transformation Specifications */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '12px',
                  padding: '18px 20px',
                  backgroundColor: '#161616',
                  border: '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '2px',
                }}
              >
                {currentTrans.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: sIdx < currentTrans.specs.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                      paddingBottom: sIdx < currentTrans.specs.length - 1 ? '8px' : '0',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        color: '#8E887E',
                        textTransform: 'uppercase',
                      }}
                    >
                      {spec.label}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: '#EAE5D9',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {spec.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => handleBookTransformation(currentTrans)}
              className="btn-gold"
              style={{ width: '100%' }}
            >
              <Sparkles size={16} />
              <span>RESERVE THIS TRANSFORMATION</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
