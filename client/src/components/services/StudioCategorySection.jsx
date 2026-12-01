import React, { useRef } from 'react';
import { Sparkles, Compass, Calendar, MapPin, CheckCircle, ArrowDown } from 'lucide-react';
import { ServiceCardItem } from './ServiceCardItem.jsx';
import { useCinematicScroll } from '../../hooks/useCinematicScroll.js';
import { CinematicImageFrame } from '../common/CinematicImageFrame.jsx';

export const StudioCategorySection = ({ category, index }) => {
  const isEven = index % 2 === 0;
  const servicesGridRef = useRef(null);
  const [textRef, isTextRevealed] = useCinematicScroll(0.12);
  const [cardsRef, isCardsRevealed] = useCinematicScroll(0.1);

  const scrollToGrid = () => {
    if (servicesGridRef.current) {
      servicesGridRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClick = () => {
    const el = document.querySelector('#book') || document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Determine ivory/warm-beige accent styling based on category theme
  const isWarmBeige = category.accentTheme === 'warm-beige' || category.accentTheme === 'ivory';
  const subtitleColor = isWarmBeige ? '#EAE5D9' : '#C6A15B';
  const tagBg = isWarmBeige ? 'rgba(234, 229, 217, 0.08)' : 'rgba(198, 161, 91, 0.08)';
  const tagBorder = isWarmBeige ? 'rgba(234, 229, 217, 0.25)' : 'rgba(198, 161, 91, 0.25)';

  return (
    <section
      id={category.id}
      style={{
        backgroundColor: index % 2 === 1 ? '#0a0a0a' : '#080808',
        padding: '60px 0 65px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.15)',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Background Glow */}
      <div
        style={{
          position: 'absolute',
          top: isEven ? '10%' : '50%',
          right: isEven ? '-5%' : 'auto',
          left: isEven ? 'auto' : '-5%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: isWarmBeige
            ? 'radial-gradient(circle, rgba(234, 229, 217, 0.05) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(198, 161, 91, 0.07) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 5 }}>

        {/* ===================================================================
            CATEGORY HERO & EDITORIAL SHOWCASE (2 Columns)
            =================================================================== */}
        <div
          className="category-showcase-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '36px',
          }}
        >
          {/* Column 1: Image Showcase (alternates left/right on desktop) */}
          <div
            className="reveal-slide-left category-hero-image-wrap"
            style={{
              order: isEven ? 1 : 2,
              position: 'relative',
            }}
          >
            <CinematicImageFrame
              src={category.heroImage}
              alt={`${category.title} ROOTS STUDIEOZ Phaltan`}
              height="380px"
              objectPosition={category.objectPosition || 'center'}
              filter={category.id === 'makeup' || category.id === 'hair' ? 'brightness(0.96) contrast(1.05)' : 'brightness(0.88) contrast(1.08)'}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8, 8, 8, 0.95) 0%, rgba(8, 8, 8, 0.25) 50%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Lower Overlay Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '24px',
                  right: '24px',
                  zIndex: 4,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    fontWeight: 700,
                    color: '#C6A15B',
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                  }}
                >
                  {category.eyebrow}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#F8F6F0',
                    fontSize: '1.35rem',
                    letterSpacing: '0.08em',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                >
                  {category.title}
                </div>
              </div>
            </CinematicImageFrame>

            {/* Corner Luxury Badge */}
            <div
              style={{
                position: 'absolute',
                top: '-16px',
                [isEven ? 'right' : 'left']: '-16px',
                padding: '12px 20px',
                backgroundColor: 'rgba(23, 23, 23, 0.96)',
                border: '1px solid #C6A15B',
                backdropFilter: 'blur(16px)',
                borderRadius: '2px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8)',
                display: 'none',
                zIndex: 5,
              }}
              className="category-pill-badge"
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  color: '#C6A15B',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                {category.badge}
              </span>
            </div>
          </div>

          {/* Column 2: Narrative & Studio Attributes */}
          <div
            ref={textRef}
            className={`reveal-fade-up category-text-col ${isTextRevealed ? 'is-revealed' : ''}`}
            style={{
              order: isEven ? 2 : 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.28em',
                  color: category.accentColor,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '10px',
                  backgroundColor: tagBg,
                  border: `1px solid ${tagBorder}`,
                  padding: '5px 12px',
                  borderRadius: '2px',
                }}
              >
                <Sparkles size={14} />
                <span>{category.eyebrow}</span>
              </div>

              <h2
                className={`reveal-heading-3d ${isTextRevealed ? 'is-revealed' : ''}`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
                  color: '#F8F6F0',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  lineHeight: 1.15,
                  textTransform: 'uppercase',
                  marginTop: '10px',
                  marginBottom: '8px',
                }}
              >
                {category.title}
              </h2>

              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.95rem, 1.8vw, 1.3rem)',
                  letterSpacing: '0.2em',
                  color: subtitleColor,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                {category.subtitle}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.94rem',
                  color: '#A6A097',
                  lineHeight: 1.8,
                  letterSpacing: '0.02em',
                }}
              >
                {category.description}
              </p>
            </div>

            {/* Category Stats / Highlights */}
            <div
              className="category-stats-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '16px',
                padding: '20px 0',
                borderTop: '1px solid rgba(198, 161, 91, 0.16)',
                borderBottom: '1px solid rgba(198, 161, 91, 0.16)',
              }}
            >
              {category.stats.map((stat, sIdx) => (
                <div key={sIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.18em',
                      color: '#8E887E',
                      textTransform: 'uppercase',
                    }}
                  >
                    {stat.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      letterSpacing: '0.04em',
                      color: '#F8F6F0',
                      fontWeight: 600,
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div
              className="category-actions-group"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap',
                marginTop: '8px',
              }}
            >
              <button
                onClick={scrollToGrid}
                className="btn-outline-gold category-explore-btn"
                style={{ padding: '13px 26px', fontSize: '0.8rem' }}
              >
                <Compass size={15} color={category.accentColor} />
                <span>Explore Services</span>
              </button>

              <button
                onClick={handleBookClick}
                className="btn-gold"
                style={{ padding: '13px 26px', fontSize: '0.8rem' }}
              >
                <Calendar size={15} />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================
            INTERACTIVE SERVICE CARDS GRID
            =================================================================== */}
        <div ref={servicesGridRef} style={{ paddingTop: '20px' }}>
          <div
            className="reveal-fade-up"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
              borderBottom: '1px solid rgba(198, 161, 91, 0.15)',
              paddingBottom: '12px',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  color: category.accentColor,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                STUDIO CATALOG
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
                }}
              >
                {category.title} EXPERIENCES
              </h4>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                color: '#8E887E',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {category.services.length} Specialized Offerings
            </div>
          </div>

          {/* Cards Grid with 3D Staggered Entrance */}
          <div
            ref={cardsRef}
            className="category-services-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '18px',
              perspective: '1000px',
              transformStyle: 'preserve-3d',
            }}
          >
            {category.services.map((service, sIndex) => (
              <div
                key={sIndex}
                className={`reveal-service-card-3d reveal-delay-${(sIndex % 8) + 1} ${isCardsRevealed ? 'is-revealed' : ''}`}
                style={{
                  height: '100%',
                }}
              >
                <ServiceCardItem
                  service={service}
                  accentColor={category.accentColor}
                  onBookClick={handleBookClick}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 768px) {
          .category-pill-badge {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
};
