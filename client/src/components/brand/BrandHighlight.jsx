import React from 'react';
import { ShieldCheck, Compass, Sparkles, MapPin } from 'lucide-react';

export const BrandHighlight = () => {
  return (
    <section
      id="about"
      style={{
        backgroundColor: '#0c0c0c',
        padding: '100px 0',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.12)',
        borderBottom: '1px solid rgba(198, 161, 91, 0.12)',
        overflow: 'hidden',
      }}
    >
      <div className="container-luxury">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '50px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Visual Showcase Frame */}
          <div
            style={{
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: '3px',
                overflow: 'hidden',
                border: '1px solid rgba(198, 161, 91, 0.28)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.75)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                alt="ROOTS STUDIOS Interior Artistry"
                style={{
                  width: '100%',
                  height: '460px',
                  objectFit: 'cover',
                  filter: 'brightness(0.85) contrast(1.1)',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8, 8, 8, 0.9) 0%, transparent 50%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '24px',
                  right: '24px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#C6A15B',
                    fontSize: '1.1rem',
                    letterSpacing: '0.1em',
                    fontWeight: 600,
                  }}
                >
                  ROOTS STUDIOS PHALTAN
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    color: '#EAE5D9',
                    fontSize: '0.8rem',
                    letterSpacing: '0.12em',
                    marginTop: '4px',
                  }}
                >
                  UNISEX SALON & BEAUTY STUDIO
                </div>
              </div>
            </div>

            {/* Floating Luxury Accent Tag */}
            <div
              style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                padding: '16px 22px',
                background: 'rgba(23, 23, 23, 0.95)',
                border: '1px solid #C6A15B',
                backdropFilter: 'blur(12px)',
                borderRadius: '2px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8)',
                display: 'none',
              }}
              className="accent-tag"
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  color: '#C6A15B',
                  fontWeight: 700,
                }}
              >
                MAHARASHTRA, INDIA
              </div>
            </div>
          </div>

          {/* Right Column: Studio Heritage & Philosophy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.28em',
                color: '#C6A15B',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} />
              <span>THE PHILOSOPHY</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
                color: '#F8F6F0',
                fontWeight: 700,
                letterSpacing: '0.08em',
                lineHeight: 1.2,
                textTransform: 'uppercase',
              }}
            >
              CRAFTED FOR <span className="gold-gradient-text">ELEGANCE</span> & COMFORT
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.92rem',
                color: '#A6A097',
                lineHeight: 1.8,
                letterSpacing: '0.03em',
              }}
            >
              Rooted in Phaltan, Maharashtra, ROOTS STUDIOS is designed as a sanctuary of refinement. We unite editorial hairdressing, clinical skin esthetics, couture nail artistry, and bridal makeup under one roof.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid #C6A15B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#C6A15B',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1rem', letterSpacing: '0.06em' }}>
                    UNCOMPROMISED HYGIENE & CARE
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', color: '#A6A097', fontSize: '0.82rem', lineHeight: 1.5, marginTop: '3px' }}>
                    Hospital-grade sterilization of all tools and individually sanitized grooming stations.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid #C6A15B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#C6A15B',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  <Compass size={16} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1rem', letterSpacing: '0.06em' }}>
                    INDIVIDUALIZED CONSULTATIONS
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', color: '#A6A097', fontSize: '0.82rem', lineHeight: 1.5, marginTop: '3px' }}>
                    Every styling and skin ritual begins with a dedicated aesthetic consultation tailored to your facial symmetry and lifestyle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .accent-tag {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
};
