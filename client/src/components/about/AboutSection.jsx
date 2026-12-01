import React, { useState } from 'react';
import { useCinematicScroll } from '../../hooks/useCinematicScroll.js';
import { CinematicImageFrame } from '../common/CinematicImageFrame.jsx';
import '../../styles/cinematicAnimations.css';
import {
  Sparkles,
  Compass,
  ShieldCheck,
  Award,
  Users,
  Feather,
  Scissors,
  Droplet,
  Heart,
  Palette,
  MapPin,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const AboutSection = () => {
  const [activeStudio, setActiveStudio] = useState('hair');
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [introRef, isIntroRevealed] = useCinematicScroll(0.12);
  const [storyRef, isStoryRevealed] = useCinematicScroll(0.12);
  const [studiosRef, isStudiosRevealed] = useCinematicScroll(0.1);
  const [pillarsRef, isPillarsRevealed] = useCinematicScroll(0.1);

  const studioCategories = [
    {
      id: 'hair',
      name: 'Hair Studio',
      title: 'PRECISION COIFFURE & TEXTURE',
      icon: <Scissors size={20} />,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
      description:
        'A dedicated sanctuary for bespoke unisex haircutting, dimensional color formulations, smoothing therapies, and revitalizing scalp treatments. Every appointment commences with a structural hair and face-shape consultation.',
      features: [
        'Unisex precision haircuts tailored to facial structure',
        'Custom color palettes, balayage, and tone balancing',
        'Keratin smoothing, deep conditioning, and protein rituals',
        'Holistic scalp detox and revitalizing therapy'
      ]
    },
    {
      id: 'skin',
      name: 'Skin Studio',
      title: 'RADIANCE & CELLULAR RITUALS',
      icon: <Droplet size={20} />,
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
      description:
        'Advanced aesthetic treatments combining soothing touch with dermatologically gentle formulations. Designed to restore, hydrate, and maintain long-term skin barrier health for men and women.',
      features: [
        'Deep pore purifying and clarifying esthetics',
        'Hydration infusions for intense cellular nourishment',
        'Signature glow rituals for special celebrations',
        'Tailored pre-care and home maintenance guidance'
      ]
    },
    {
      id: 'nails',
      name: 'Nail Studio',
      title: 'COUTURE MANICURE & FINESSE',
      icon: <Heart size={20} />,
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80',
      description:
        'Where nail wellness meets high-fashion artistry. From minimalist structured gels to couture extensions, our nail studio ensures gentle nail plate care alongside pristine aesthetics.',
      features: [
        'Luxury spa manicures and restorative pedicures',
        'Long-wear gel overlays and natural nail fortification',
        'Bespoke hand-painted nail artistry and embellishments',
        'Strict single-use buffer and sterilized tool protocols'
      ]
    },
    {
      id: 'makeup',
      name: 'Makeup Studio',
      title: 'BRIDAL & CELEBRATION GLAMOUR',
      icon: <Palette size={20} />,
      image: '/images/royal-bridal-glamour.jpg',
      objectPosition: 'center 20%',
      description:
        'Couture beauty artistry curated for weddings, special celebrations, and editorial photography. We specialize in radiant, skin-like finishes that photograph flawlessly and endure beautifully.',
      features: [
        'High-definition bridal makeup and jewelry setting',
        'Refined party and celebration evening glam',
        'Editorial, cinematic, and portfolio beauty styling',
        'Personalized undertone matching and custom contouring'
      ]
    }
  ];

  const currentStudioData = studioCategories.find((s) => s.id === activeStudio) || studioCategories[0];

  const pillars = [
    {
      icon: <Users size={22} />,
      title: 'EQUAL UNISEX ARTISTRY',
      desc: 'Thoughtfully designed styling spaces and tailored services catering with equal sophistication to both women and men.'
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'UNCOMPROMISED HYGIENE',
      desc: 'Hospital-grade autoclaving of metal tools, single-use sanitary essentials, and thoroughly disinfected stations.'
    },
    {
      icon: <Feather size={22} />,
      title: 'CURATED FORMULATIONS',
      desc: 'We exclusively select reputable, skin-safe, and hair-friendly formulations free from harsh unnecessary additives.'
    },
    {
      icon: <Compass size={22} />,
      title: 'BESPOKE CONSULTATIONS',
      desc: 'No hurried routines. We listen to your lifestyle, hair texture, and skin goals before recommending any treatment.'
    }
  ];

  return (
    <section
      id="about"
      style={{
        backgroundColor: '#080808',
        padding: '65px 0 70px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.15)',
        overflow: 'hidden'
      }}
    >
      {/* Real ROOTS STUDIEOZ Salon Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/roots-studieoz-salon-poster.jpg"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          pointerEvents: 'none',
          zIndex: 1,
          opacity: 0.52,
          filter: 'brightness(0.95) contrast(1.08) blur(0.5px)',
        }}
      >
        <source src="/videos/roots-studieoz-salon-real.mp4" type="video/mp4" />
      </video>

      {/* Luxury Dark Obsidian Scrim Vignette Overlay to ensure 100% crisp readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(8, 8, 8, 0.65) 0%, rgba(8, 8, 8, 0.88) 85%, #080808 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Background Subtle Ambient Aura */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198, 161, 91, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198, 161, 91, 0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* ===================================================================
            1. SECTION INTRO HEADER
            =================================================================== */}
        <div
          ref={introRef}
          className={`reveal-fade-up ${isIntroRevealed ? 'is-revealed' : ''}`}
          style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 40px' }}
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
              marginBottom: '14px'
            }}
          >
            <Sparkles size={14} />
            <span>ABOUT ROOTS STUDIEOZ</span>
          </div>

          <h2
            className={`reveal-heading-3d ${isIntroRevealed ? 'is-revealed' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.8vw, 3.5rem)',
              color: '#F8F6F0',
              fontWeight: 700,
              letterSpacing: '0.08em',
              lineHeight: 1.15,
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}
          >
            A SANCTUARY OF <span className="gold-gradient-text">ARTISTRY</span> & REFINEMENT
          </h2>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              color: '#C6A15B',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              marginBottom: '22px'
            }}
          >
            <MapPin size={15} />
            <span>PHALTAN, MAHARASHTRA, INDIA</span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.96rem',
              color: '#A6A097',
              lineHeight: 1.8,
              letterSpacing: '0.03em'
            }}
          >
            ROOTS STUDIEOZ brings world-class unisex artistry, clinical hygiene, and bespoke beauty care
            to Phaltan, Maharashtra—uniting specialized talent, luxury comfort, and flawless craftsmanship.
          </p>
        </div>

        {/* ===================================================================
            2. OUR STORY & ABOUT OUR STUDIO (Editorial 2-Column Layout)
            =================================================================== */}
        <div
          ref={storyRef}
          className="about-story-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '48px'
          }}
        >
          {/* Left Column: Visual Composition with Gold Accents */}
          <div className="reveal-slide-left about-hero-image-wrap" style={{ position: 'relative' }}>
            <CinematicImageFrame
              src="/images/roots-luxury-salon-interior.jpg"
              alt="ROOTS STUDIEOZ Phaltan Saloon Interior"
              height="auto"
              objectFit="contain"
              objectPosition="center"
              backgroundColor="#080808"
              filter="brightness(0.98) contrast(1.05)"
            />

            {/* Floating Luxury Detail Badge */}
            <div
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                padding: '18px 24px',
                background: 'rgba(23, 23, 23, 0.95)',
                border: '1px solid #C6A15B',
                backdropFilter: 'blur(16px)',
                borderRadius: '2px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.85)',
                display: 'none',
                zIndex: 5
              }}
              className="about-accent-badge"
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.22em',
                  color: '#C6A15B',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                UNISEX EXPERIENCES
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '0.95rem',
                  color: '#F8F6F0',
                  marginTop: '2px'
                }}
              >
                HAIR &bull; SKIN &bull; NAILS &bull; MAKEUP
              </div>
            </div>
          </div>

          {/* Right Column: Narrative (Our Story & About Our Studio) */}
          <div
            className={`reveal-fade-up ${isStoryRevealed ? 'is-revealed' : ''}`}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.25em',
                  color: '#C6A15B',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '10px'
                }}
              >
                OUR STORY
              </div>
              <h3
                className={`reveal-heading-3d ${isStoryRevealed ? 'is-revealed' : ''}`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.9rem',
                  color: '#F8F6F0',
                  letterSpacing: '0.06em',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  marginBottom: '14px'
                }}
              >
                A VISION BORN FOR PHALTAN
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  color: '#A6A097',
                  lineHeight: 1.8,
                  letterSpacing: '0.02em'
                }}
              >
                Born from a vision to bring metropolitan saloon standards to Phaltan, ROOTS STUDIEOZ delivers
                elevated hair transformations, clinical skincare, couture nail design, and bridal artistry within
                an atmosphere of quiet luxury.
              </p>
            </div>

            {/* Mobile-toggleable extended story */}
            <div className={`about-extra-story ${isAboutExpanded ? 'is-expanded' : ''}`}>
              {/* Glowing flowing gold light line */}
              <div style={{ position: 'relative', height: '1px', backgroundColor: 'rgba(198, 161, 91, 0.16)', overflow: 'hidden', margin: '14px 0' }}>
                <div
                  className="flowing-light-beam"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent 0%, #FFF4D0 50%, transparent 100%)',
                  }}
                />
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.25em',
                    color: '#C6A15B',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    marginBottom: '10px'
                  }}
                >
                  ABOUT OUR STUDIO
                </div>
                <h3
                  className={`reveal-heading-3d ${isStoryRevealed ? 'is-revealed' : ''}`}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.9rem',
                    color: '#F8F6F0',
                    letterSpacing: '0.06em',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: '14px'
                  }}
                >
                  PURPOSEFUL ARCHITECTURE & AMBIANCE
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.92rem',
                    color: '#A6A097',
                    lineHeight: 1.8,
                    letterSpacing: '0.02em'
                  }}
                >
                  Curated with ambient gold lighting, acoustic tranquility, and ergonomic private suites,
                  our Phaltan studio offers an unhurried escape designed for pure aesthetic indulgence.
                </p>
              </div>
            </div>

            {/* Mobile Read More / Read Less Toggle */}
            <button
              type="button"
              onClick={() => setIsAboutExpanded(!isAboutExpanded)}
              className="about-read-more-btn"
            >
              <span>{isAboutExpanded ? 'Show Less' : 'Read Full Story'}</span>
              <ArrowRight
                size={14}
                style={{
                  transform: isAboutExpanded ? 'rotate(-90deg)' : 'rotate(90deg)',
                  transition: 'transform 0.3s ease',
                }}
              />
            </button>
          </div>
        </div>

        {/* ===================================================================
            3. THE FOUR BEAUTY STUDIOS (Interactive Showcase)
            =================================================================== */}
        <div ref={studiosRef} style={{ marginBottom: '48px' }}>
          <div
            className={`reveal-fade-up ${isStudiosRevealed ? 'is-revealed' : ''}`}
            style={{ textAlign: 'center', marginBottom: '28px' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                letterSpacing: '0.28em',
                color: '#C6A15B',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '8px'
              }}
            >
              DISTINCT DISCIPLINES
            </div>
            <h3
              className={`reveal-heading-3d ${isStudiosRevealed ? 'is-revealed' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              THE FOUR STUDIEOZ OF <span className="gold-gradient-text">ROOTS</span>
            </h3>
          </div>

          {/* Studio Selector Tabs */}
          <div
            className="about-tabs-grid"
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            {studioCategories.map((item, sTabIdx) => {
              const isSelected = activeStudio === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveStudio(item.id)}
                  className={`reveal-zoom-in reveal-delay-${sTabIdx + 1}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 24px',
                    backgroundColor: isSelected ? '#C6A15B' : 'rgba(23, 23, 23, 0.85)',
                    color: isSelected ? '#080808' : '#EAE5D9',
                    border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.25)',
                    borderRadius: '2px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.15em',
                    fontWeight: isSelected ? 700 : 500,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Studio Feature Card */}
          <div
            className="reveal-zoom-in about-studio-card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '28px',
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '3px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.7)'
            }}
          >
            <div className="reveal-slide-left about-studio-img" style={{ height: '320px', position: 'relative' }}>
              <img
                src={currentStudioData.image}
                alt={currentStudioData.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: currentStudioData.objectPosition || 'center',
                  display: 'block',
                  filter: currentStudioData.id === 'makeup' ? 'brightness(0.96) contrast(1.05)' : 'brightness(0.85) contrast(1.1)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to right, rgba(18, 18, 18, 0.8) 0%, transparent 60%)'
                }}
              />
            </div>

            <div
              className="reveal-fade-up about-studio-body"
              style={{
                padding: '24px 24px 24px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '14px'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#C6A15B',
                  fontSize: '0.74rem',
                  letterSpacing: '0.22em',
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}
              >
                {currentStudioData.name} &bull; PHALTAN
              </div>

              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.6rem',
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                {currentStudioData.title}
              </h4>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.9rem',
                  lineHeight: 1.7
                }}
              >
                {currentStudioData.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
                {currentStudioData.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle2 size={16} color="#C6A15B" />
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: '#EAE5D9',
                        fontSize: '0.84rem',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            6. WHY CHOOSE ROOTS STUDIOS (4 Distinct Pillars)
            =================================================================== */}
        <div ref={pillarsRef}>
          <div
            className={`reveal-fade-up ${isPillarsRevealed ? 'is-revealed' : ''}`}
            style={{ textAlign: 'center', marginBottom: '32px' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                letterSpacing: '0.28em',
                color: '#C6A15B',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '8px'
              }}
            >
              STANDARDS OF DISTINCTION
            </div>
            <h3
              className={`reveal-heading-3d ${isPillarsRevealed ? 'is-revealed' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              WHY CHOOSE <span className="gold-gradient-text">ROOTS STUDIEOZ</span>
            </h3>
          </div>

          <div
            className="about-pillars-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              perspective: '1000px',
              transformStyle: 'preserve-3d',
            }}
          >
            {pillars.map((item, idx) => (
              <div
                key={idx}
                className={`reveal-card-3d reveal-delay-${idx + 1} about-pillar-card ${isPillarsRevealed ? 'is-revealed' : ''}`}
                style={{
                  padding: '24px 20px',
                  backgroundColor: '#141414',
                  border: '1px solid rgba(198, 161, 91, 0.18)',
                  borderRadius: '3px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid #C6A15B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#C6A15B',
                    backgroundColor: 'rgba(198, 161, 91, 0.08)'
                  }}
                >
                  {item.icon}
                </div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#F8F6F0',
                    fontSize: '1.05rem',
                    letterSpacing: '0.08em',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    color: '#A6A097',
                    fontSize: '0.84rem',
                    lineHeight: 1.6
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 768px) {
          .about-accent-badge {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
};
