import React, { useState } from 'react';
import { Sparkles, Maximize2, Camera, MapPin } from 'lucide-react';
import { galleryItems } from '../../data/galleryData.js';
import { GalleryLightbox } from './GalleryLightbox.jsx';
import { useCinematicScroll } from '../../hooks/useCinematicScroll.js';

// 18 Subtle Background Golden Particles
const goldenParticles = [
  { id: 1, left: '6%', top: '12%', size: 2.5, duration: 13, delay: -2, floatX: 14, floatY: -50 },
  { id: 2, left: '16%', top: '34%', size: 3, duration: 16, delay: -8, floatX: -18, floatY: -65 },
  { id: 3, left: '26%', top: '72%', size: 2, duration: 12, delay: -4, floatX: 18, floatY: -45 },
  { id: 4, left: '38%', top: '20%', size: 3.5, duration: 17, delay: -11, floatX: -12, floatY: -75 },
  { id: 5, left: '52%', top: '62%', size: 2, duration: 14, delay: -1, floatX: 16, floatY: -55 },
  { id: 6, left: '66%', top: '16%', size: 3, duration: 15, delay: -6, floatX: -16, floatY: -60 },
  { id: 7, left: '78%', top: '42%', size: 2.5, duration: 13, delay: -12, floatX: 12, floatY: -50 },
  { id: 8, left: '90%', top: '78%', size: 3.5, duration: 18, delay: -5, floatX: -20, floatY: -70 },
  { id: 9, left: '10%', top: '86%', size: 2, duration: 11, delay: -3, floatX: 15, floatY: -40 },
  { id: 10, left: '32%', top: '48%', size: 2.5, duration: 15, delay: -9, floatX: -15, floatY: -55 },
  { id: 11, left: '46%', top: '90%', size: 3, duration: 16, delay: -13, floatX: 18, floatY: -65 },
  { id: 12, left: '60%', top: '38%', size: 2, duration: 12, delay: -4, floatX: -14, floatY: -45 },
  { id: 13, left: '74%', top: '82%', size: 3, duration: 17, delay: -10, floatX: 10, floatY: -60 },
  { id: 14, left: '86%', top: '24%', size: 2.5, duration: 14, delay: -2, floatX: -18, floatY: -50 },
  { id: 15, left: '20%', top: '8%', size: 2, duration: 13, delay: -7, floatX: 14, floatY: -35 },
  { id: 16, left: '94%', top: '52%', size: 3, duration: 15, delay: -9, floatX: -10, floatY: -55 },
  { id: 17, left: '4%', top: '56%', size: 2.5, duration: 14, delay: -5, floatX: 12, floatY: -48 },
  { id: 18, left: '50%', top: '6%', size: 3, duration: 16, delay: -3, floatX: -14, floatY: -52 },
];

export const GallerySection = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [headerRef, isHeaderRevealed] = useCinematicScroll(0.12);
  const [gridRef, isGridRevealed] = useCinematicScroll(0.1);

  const handleOpenLightbox = (item) => {
    const idx = galleryItems.findIndex((it) => it.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev > 0 ? prev - 1 : galleryItems.length - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev < galleryItems.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section
      id="gallery"
      style={{
        backgroundColor: '#070707',
        padding: '50px 0 60px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.15)',
        overflow: 'hidden',
      }}
    >
      {/* Background Subtle Ambient Aura */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198, 161, 91, 0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Feature 1: Subtle Automatic Floating Golden Particles */}
      <div
        className="gallery-particles-container"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        {goldenParticles.map((p) => (
          <span
            key={p.id}
            className="gallery-golden-particle"
            style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #FFF4D0 0%, #C6A15B 60%, rgba(198, 161, 91, 0) 100%)',
              boxShadow: '0 0 6px rgba(198, 161, 91, 0.7), 0 0 12px rgba(198, 161, 91, 0.3)',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--float-x': `${p.floatX}px`,
              '--float-y': `${p.floatY}px`,
            }}
          />
        ))}
      </div>

      <div className="container-luxury" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* ===================================================================
            SECTION INTRO & HEADER (Compact Luxury Spacing)
            =================================================================== */}
        <div
          ref={headerRef}
          className={`reveal-fade-up ${isHeaderRevealed ? 'is-revealed' : ''}`}
          style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 28px' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.74rem',
              letterSpacing: '0.3em',
              color: '#C6A15B',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '8px',
            }}
          >
            <Camera size={14} />
            <span>ROOTS STUDIEOZ LOOKBOOK</span>
          </div>

          {/* Feature 5: Golden Heading Sweep Animation */}
          <h2
            className={`reveal-heading-3d ${isHeaderRevealed ? 'is-revealed' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.4vw, 3.4rem)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            <span className="gallery-heading-portfolio">PORTFOLIO & </span>
            <span className="gallery-heading-gold-sweep">GALLERY</span>
          </h2>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#C6A15B',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.82rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            <MapPin size={14} />
            <span>PHALTAN FLAGSHIP ATELIER</span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.92rem',
              color: '#A6A097',
              lineHeight: 1.65,
              letterSpacing: '0.02em',
            }}
          >
            Explore our curated portfolio showcasing editorial transformations, restorative skincare rituals, haute nail artistry, bridal opulence, and the serene interior architecture of ROOTS STUDIEOZ in Phaltan.
          </p>
        </div>

        {/* ===================================================================
            SINGLE FILTER BUTTON: ALL WORKS
            =================================================================== */}
        <div
          className="reveal-fade-up"
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '28px',
          }}
        >
          <button
            type="button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 24px',
              backgroundColor: 'rgba(198, 161, 91, 0.16)',
              color: '#C6A15B',
              border: '1px solid #C6A15B',
              borderRadius: '2px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              letterSpacing: '0.15em',
              fontWeight: 700,
              textTransform: 'uppercase',
              cursor: 'default',
              boxShadow: '0 0 20px rgba(198, 161, 91, 0.2)',
            }}
          >
            <span>ALL WORKS</span>
            <span
              style={{
                fontSize: '0.68rem',
                color: '#080808',
                backgroundColor: '#C6A15B',
                padding: '2px 7px',
                borderRadius: '10px',
                fontWeight: 700,
              }}
            >
              {galleryItems.length}
            </span>
          </button>
        </div>

        {/* ===================================================================
            CURATED 8-PIECE EDITORIAL GRID (Responsive 4/2/1 Columns)
            Feature 2: Staggered Cinematic Card Reveal
            Feature 4: Automatic Golden Border Light Beam & Glow
            =================================================================== */}
        <div
          ref={gridRef}
          className="gallery-responsive-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: '22px',
          }}
        >
          {galleryItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              style={{
                position: 'relative',
                height: '380px',
                borderRadius: '3px',
                overflow: 'hidden',
                backgroundColor: '#141414',
                border: '1px solid rgba(198, 161, 91, 0.2)',
                cursor: 'pointer',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7)',
                transitionDelay: `${(idx % 8) * 0.09}s`,
              }}
              className={`gallery-cinematic-card gallery-card-hover ${isGridRevealed ? 'is-revealed' : ''}`}
            >
              {/* Feature 4: Automatic Golden Perimeter Light Beam */}
              <div className="gallery-card-border-light-container" aria-hidden="true">
                <div className={`gallery-border-beam-top gallery-beam-stagger-${idx % 4}`} />
                <div className={`gallery-border-beam-bottom gallery-beam-stagger-${(idx + 2) % 4}`} />
              </div>

              {/* Feature 3: Automatic Cinematic Image Zoom (Gentle Ken Burns Breathing) */}
              <img
                src={item.image}
                alt={item.title}
                className={`gallery-auto-zoom-img gallery-zoom-stagger-${idx % 4}`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85';
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.88) contrast(1.08)',
                  transformOrigin: 'center center',
                  willChange: 'transform',
                }}
              />

              {/* Gradient Scrim */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8, 8, 8, 0.95) 0%, rgba(8, 8, 8, 0.4) 40%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Top Category Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  left: '18px',
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.2em',
                    fontWeight: 700,
                    color: '#C6A15B',
                    backgroundColor: 'rgba(8, 8, 8, 0.85)',
                    border: '1px solid rgba(198, 161, 91, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '2px',
                    textTransform: 'uppercase',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {item.categoryName}
                </span>
              </div>

              {/* Hover Zoom Icon */}
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(8, 8, 8, 0.8)',
                  border: '1px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  opacity: 0,
                  transform: 'scale(0.85)',
                  transition: 'all 0.3s ease',
                  zIndex: 2,
                }}
                className="zoom-pill"
              >
                <Maximize2 size={16} />
              </div>

              {/* Bottom Captions */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '22px',
                  left: '22px',
                  right: '22px',
                  zIndex: 2,
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#F8F6F0',
                    fontSize: '1.2rem',
                    letterSpacing: '0.06em',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    lineHeight: 1.25,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    color: '#A6A097',
                    fontSize: '0.78rem',
                    lineHeight: 1.5,
                    marginTop: '4px',
                  }}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          items={galleryItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      {/* Scoped Automatic Cinematic Animations & Responsive Styles */}
      <style>{`
        /* ===================================================================
           1. RESPONSIVE GRID LAYOUT (4-Column Desktop, 2-Column Tablet, 1 Mobile)
           =================================================================== */
        @media (min-width: 1100px) {
          .gallery-responsive-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1099px) {
          .gallery-responsive-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 360px) and (max-width: 767px) {
          .gallery-responsive-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 359px) {
          .gallery-responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* ===================================================================
           2. FEATURE 1: AUTOMATIC FLOATING GOLDEN PARTICLES
           =================================================================== */
        @keyframes galleryParticleFloat {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0.12;
          }
          30% {
            opacity: 0.7;
          }
          50% {
            transform: translate3d(var(--float-x, 15px), var(--float-y, -50px), 0);
            opacity: 0.85;
          }
          70% {
            opacity: 0.45;
          }
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.12;
          }
        }
        .gallery-golden-particle {
          animation: galleryParticleFloat ease-in-out infinite;
          will-change: transform, opacity;
          pointer-events: none;
        }

        /* ===================================================================
           3. FEATURE 2: CINEMATIC CARD STAGGERED REVEAL
           =================================================================== */
        .gallery-cinematic-card {
          opacity: 0;
          transform: perspective(1000px) translateY(32px) scale(0.97);
          transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease;
          will-change: opacity, transform;
          animation: galleryCardAutoBorderGlow 5.5s ease-in-out infinite;
        }
        .gallery-cinematic-card.is-revealed {
          opacity: 1;
          transform: perspective(1000px) translateY(0) scale(1);
        }

        /* ===================================================================
           4. FEATURE 3: AUTOMATIC SUBTLE IMAGE ZOOM (Ken Burns Breathing)
           =================================================================== */
        @keyframes galleryKenBurnsZoom {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.042);
          }
        }
        .gallery-auto-zoom-img {
          animation: galleryKenBurnsZoom 13s ease-in-out infinite alternate;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gallery-zoom-stagger-0 { animation-duration: 12s; animation-delay: 0s; }
        .gallery-zoom-stagger-1 { animation-duration: 14s; animation-delay: -3.5s; }
        .gallery-zoom-stagger-2 { animation-duration: 13s; animation-delay: -7s; }
        .gallery-zoom-stagger-3 { animation-duration: 15s; animation-delay: -10.5s; }

        /* ===================================================================
           5. FEATURE 4: AUTOMATIC GOLDEN BORDER LIGHT EFFECT & PERIMETER BEAM
           =================================================================== */
        @keyframes galleryCardAutoBorderGlow {
          0%, 100% {
            border-color: rgba(198, 161, 91, 0.22);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.7), 0 0 12px rgba(198, 161, 91, 0.08);
          }
          50% {
            border-color: rgba(212, 175, 55, 0.52);
            box-shadow: 0 18px 40px rgba(0, 0, 0, 0.8), 0 0 22px rgba(198, 161, 91, 0.28), inset 0 0 12px rgba(198, 161, 91, 0.1);
          }
        }

        .gallery-card-border-light-container {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          overflow: hidden;
          z-index: 4;
        }

        .gallery-border-beam-top {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(198, 161, 91, 0.25) 20%, #FFF4D0 50%, #C6A15B 80%, transparent 100%);
          animation: galleryBeamTop 4.2s ease-in-out infinite;
        }

        .gallery-border-beam-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #C6A15B 20%, #FFF4D0 50%, rgba(198, 161, 91, 0.25) 80%, transparent 100%);
          animation: galleryBeamBottom 4.2s ease-in-out infinite;
        }

        @keyframes galleryBeamTop {
          0% {
            transform: translateX(-110%);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateX(110%);
            opacity: 0;
          }
        }

        @keyframes galleryBeamBottom {
          0% {
            transform: translateX(110%);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateX(-110%);
            opacity: 0;
          }
        }

        .gallery-beam-stagger-0 { animation-delay: 0s; }
        .gallery-beam-stagger-1 { animation-delay: -1.05s; }
        .gallery-beam-stagger-2 { animation-delay: -2.1s; }
        .gallery-beam-stagger-3 { animation-delay: -3.15s; }

        /* ===================================================================
           6. FEATURE 5: AUTOMATIC GOLDEN HEADING SWEEP ANIMATION
           =================================================================== */
        @keyframes galleryHeadingShimmerSweep {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        .gallery-heading-portfolio {
          color: #F8F6F0;
          background: linear-gradient(
            110deg,
            #F8F6F0 0%,
            #F8F6F0 40%,
            #FFF6DC 50%,
            #E5C77A 56%,
            #F8F6F0 66%,
            #F8F6F0 100%
          );
          background-size: 240% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: galleryHeadingShimmerSweep 7s ease-in-out infinite;
        }

        .gallery-heading-gold-sweep {
          background: linear-gradient(
            110deg,
            #C6A15B 0%,
            #E5C77A 20%,
            #FFF8E7 45%,
            #E5C77A 60%,
            #C6A15B 80%,
            #8E6E2D 100%
          );
          background-size: 240% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: galleryHeadingShimmerSweep 7s ease-in-out infinite;
          animation-delay: 0.35s;
        }

        /* ===================================================================
           7. INTERACTIVE POLISH (Seamlessly preserves manual hover interactions)
           =================================================================== */
        .gallery-card-hover {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease;
          transform-style: preserve-3d;
        }
        .gallery-card-hover:hover {
          transform: perspective(1000px) translate3d(0, -6px, 16px) scale(1.02) !important;
          border-color: rgba(198, 161, 91, 0.6) !important;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9), 0 0 25px rgba(198, 161, 91, 0.35) !important;
        }
        .gallery-card-hover:hover .gallery-auto-zoom-img {
          transform: scale(1.065);
        }
        .gallery-card-hover:hover .zoom-pill {
          opacity: 1 !important;
          transform: scale(1) !important;
        }

        /* ===================================================================
           8. REDUCED MOTION PREFERENCE (Accessibility)
           =================================================================== */
        @media (prefers-reduced-motion: reduce) {
          .gallery-golden-particle,
          .gallery-auto-zoom-img,
          .gallery-border-beam-top,
          .gallery-border-beam-bottom,
          .gallery-heading-portfolio,
          .gallery-heading-gold-sweep {
            animation: none !important;
            transform: none !important;
          }
          .gallery-cinematic-card {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};
