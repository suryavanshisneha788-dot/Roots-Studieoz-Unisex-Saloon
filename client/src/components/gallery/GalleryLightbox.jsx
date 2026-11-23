import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles, MapPin } from 'lucide-react';

export const GalleryLightbox = ({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const currentItem = items[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!currentItem) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'rgba(5, 5, 5, 0.96)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 20px',
        animation: 'fadeIn 0.25s ease-out',
      }}
      onClick={onClose}
    >
      {/* Top Bar: Brand, Counter, Close */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          zIndex: 10,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles size={16} color="#C6A15B" />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              color: '#F8F6F0',
              fontSize: '1rem',
              letterSpacing: '0.14em',
              fontWeight: 700,
            }}
          >
            ROOTS STUDIOS <span style={{ color: '#C6A15B' }}>GALLERY</span>
          </span>
        </div>

        {/* Counter */}
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            color: '#C6A15B',
            fontWeight: 600,
          }}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Lightbox"
          style={{
            background: 'rgba(23, 23, 23, 0.8)',
            border: '1px solid rgba(198, 161, 91, 0.3)',
            borderRadius: '50%',
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#EAE5D9',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C6A15B';
            e.currentTarget.style.color = '#C6A15B';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198, 161, 91, 0.3)';
            e.currentTarget.style.color = '#EAE5D9';
          }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Center Area: Image & Nav Buttons */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '1280px',
          margin: 'auto',
          position: 'relative',
          padding: '20px 0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prev Button */}
        <button
          onClick={onPrev}
          aria-label="Previous Image"
          style={{
            background: 'rgba(23, 23, 23, 0.75)',
            border: '1px solid rgba(198, 161, 91, 0.35)',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#C6A15B',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(198, 161, 91, 0.2)';
            e.currentTarget.style.transform = 'scale(1.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(23, 23, 23, 0.75)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <ChevronLeft size={26} />
        </button>

        {/* Active Image Container */}
        <div
          style={{
            maxWidth: '920px',
            maxHeight: '68vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '3px',
            overflow: 'hidden',
            border: '1px solid rgba(198, 161, 91, 0.35)',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95), 0 0 35px rgba(198, 161, 91, 0.15)',
            backgroundColor: '#080808',
          }}
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            onError={(e) => {
              if (currentItem.id === 4) {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1761718209835-c8586b7dcac0?auto=format&fit=crop&w=1200&q=85';
              }
            }}
            style={{
              maxWidth: '100%',
              maxHeight: '68vh',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        {/* Next Button */}
        <button
          onClick={onNext}
          aria-label="Next Image"
          style={{
            background: 'rgba(23, 23, 23, 0.75)',
            border: '1px solid rgba(198, 161, 91, 0.35)',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#C6A15B',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(198, 161, 91, 0.2)';
            e.currentTarget.style.transform = 'scale(1.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(23, 23, 23, 0.75)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <ChevronRight size={26} />
        </button>
      </div>

      {/* Bottom Caption Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          margin: '0 auto',
          textAlign: 'center',
          zIndex: 10,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            letterSpacing: '0.22em',
            color: '#C6A15B',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {currentItem.categoryName}
        </span>
        <h4
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            letterSpacing: '0.06em',
            color: '#F8F6F0',
            fontWeight: 700,
            textTransform: 'uppercase',
            marginTop: '4px',
            marginBottom: '4px',
          }}
        >
          {currentItem.title}
        </h4>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            color: '#A6A097',
            letterSpacing: '0.02em',
          }}
        >
          {currentItem.subtitle} &bull; <span style={{ color: '#C6A15B' }}>ROOTS STUDIOS, Phaltan</span>
        </p>
      </div>
    </div>
  );
};
