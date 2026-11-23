import React, { useState } from 'react';
import { Sparkles, Maximize2, Camera, MapPin } from 'lucide-react';
import { galleryCategories, galleryItems } from '../../data/galleryData.js';
import { GalleryLightbox } from './GalleryLightbox.jsx';

export const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (item) => {
    const idx = filteredItems.findIndex((it) => it.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section
      id="gallery"
      style={{
        backgroundColor: '#070707',
        padding: '120px 0 130px',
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

      <div className="container-luxury" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* ===================================================================
            SECTION INTRO & HEADER
            =================================================================== */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 60px' }}>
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
              marginBottom: '12px',
            }}
          >
            <Camera size={14} />
            <span>ROOTS STUDIOS LOOKBOOK</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.6vw, 3.5rem)',
              color: '#F8F6F0',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            PORTFOLIO & <span className="gold-gradient-text">GALLERY</span>
          </h2>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#C6A15B',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            <MapPin size={15} />
            <span>PHALTAN FLAGSHIP ATELIER</span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              color: '#A6A097',
              lineHeight: 1.7,
              letterSpacing: '0.03em',
            }}
          >
            Explore our curated portfolio showcasing editorial transformations, restorative skincare rituals, haute nail artistry, bridal opulence, and the serene interior architecture of ROOTS STUDIOS in Phaltan.
          </p>
        </div>

        {/* ===================================================================
            CATEGORY FILTER BUTTONS
            =================================================================== */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '54px',
          }}
        >
          {galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const count = cat.id === 'all'
              ? galleryItems.length
              : galleryItems.filter((i) => i.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 22px',
                  backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.16)' : '#121212',
                  color: isSelected ? '#C6A15B' : '#EAE5D9',
                  border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.15em',
                  fontWeight: isSelected ? 700 : 500,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isSelected ? '0 0 20px rgba(198, 161, 91, 0.2)' : 'none',
                }}
              >
                <span>{cat.label}</span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    color: isSelected ? '#080808' : '#8E887E',
                    backgroundColor: isSelected ? '#C6A15B' : 'rgba(255, 255, 255, 0.08)',
                    padding: '2px 6px',
                    borderRadius: '10px',
                    fontWeight: 700,
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ===================================================================
            MASONRY / EDITORIAL GRID
            =================================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '24px',
          }}
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              style={{
                position: 'relative',
                height: item.aspect === 'tall' ? '460px' : item.aspect === 'wide' ? '320px' : '380px',
                borderRadius: '3px',
                overflow: 'hidden',
                backgroundColor: '#141414',
                border: '1px solid rgba(198, 161, 91, 0.2)',
                cursor: 'pointer',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7)',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
              }}
              className="gold-border-glow gallery-card-hover"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                onError={(e) => {
                  if (item.id === 4) {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1761718209835-c8586b7dcac0?auto=format&fit=crop&w=1200&q=85';
                  }
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.85) contrast(1.1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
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
                    fontSize: '1.25rem',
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
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      <style>{`
        .gallery-card-hover:hover img {
          transform: scale(1.05);
        }
        .gallery-card-hover:hover .zoom-pill {
          opacity: 1 !important;
          transform: scale(1) !important;
        }
      `}</style>
    </section>
  );
};
