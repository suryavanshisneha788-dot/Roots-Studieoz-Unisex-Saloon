import React, { useState } from 'react';
import {
  Sparkles,
  Compass,
  Target,
  Eye,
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

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
      title: 'Styling Sanctuary',
      subtitle: 'Ergonomic workstations designed for relaxation'
    },
    {
      url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      title: 'Hair Spa & Wash Bar',
      subtitle: 'Acoustic tranquility and soothing scalp massage'
    },
    {
      url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
      title: 'Private Consultation Suite',
      subtitle: 'Dedicated discussions for your signature style'
    },
    {
      url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
      title: 'Bridal & Beauty Vanity',
      subtitle: 'Color-balanced studio illumination'
    }
  ];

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
        padding: '110px 0 130px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.15)',
        overflow: 'hidden'
      }}
    >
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
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 80px' }}>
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
            <span>ABOUT ROOTS STUDIOS</span>
          </div>

          <h2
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
            ROOTS STUDIOS is an upscale unisex salon and beauty studio created to deliver an elevated grooming,
            styling, and rejuvenation experience. Founded in Phaltan, we bring meticulous attention to detail,
            modern hygiene, and specialized expertise under one cohesive roof.
          </p>
        </div>

        {/* ===================================================================
            2. OUR STORY & ABOUT OUR STUDIO (Editorial 2-Column Layout)
            =================================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '50px',
            alignItems: 'center',
            marginBottom: '100px'
          }}
        >
          {/* Left Column: Visual Composition with Gold Accents */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: '3px',
                overflow: 'hidden',
                border: '1px solid rgba(198, 161, 91, 0.3)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85"
                alt="ROOTS STUDIOS Phaltan Salon Interior"
                style={{
                  width: '100%',
                  height: '520px',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.85) contrast(1.1)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8, 8, 8, 0.95) 0%, rgba(8, 8, 8, 0.2) 60%, transparent 100%)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '30px',
                  right: '30px'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#C6A15B',
                    fontSize: '1.25rem',
                    letterSpacing: '0.1em',
                    fontWeight: 700
                  }}
                >
                  ROOTS STUDIOS
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    color: '#EAE5D9',
                    fontSize: '0.8rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    marginTop: '4px'
                  }}
                >
                  FLAGSHIP STUDIO &bull; PHALTAN
                </div>
              </div>
            </div>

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
                display: 'none'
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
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
                ROOTS STUDIOS was envisioned to bring high-caliber, metropolitan salon standards to Phaltan,
                Maharashtra. We identified a desire for a sophisticated, truly unisex space where clients
                could enjoy premium hair transformations, restorative skin therapies, elegant nail care, and
                flawless makeup without compromising on hospitality, hygiene, or privacy.
              </p>
            </div>

            <div style={{ height: '1px', backgroundColor: 'rgba(198, 161, 91, 0.16)' }} />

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
                Every element of our Phaltan studio has been carefully curated—from customized acoustic warmth
                and warm gold lighting to plush ergonomic chairs and dedicated treatment stations.
                Our environment is designed to provide an unhurried escape where you can unwind while our
                stylists and therapists attend to your aesthetic needs.
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================================
            3. LUXURY PHOTOGRAPHY MOSAIC
            =================================================================== */}
        <div style={{ marginBottom: '110px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                letterSpacing: '0.25em',
                color: '#C6A15B',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '8px'
              }}
            >
              STUDIO ATMOSPHERE
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              GLIMPSES OF THE <span className="gold-gradient-text">SANCTUARY</span>
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  height: '320px',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  border: '1px solid rgba(198, 161, 91, 0.2)',
                  backgroundColor: '#171717',
                  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)'
                }}
                className="gold-border-glow"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.75) contrast(1.1)',
                    transition: 'transform 0.6s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(8, 8, 8, 0.9) 0%, transparent 55%)',
                    pointerEvents: 'none'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    zIndex: 2
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: '#F8F6F0',
                      fontSize: '1.05rem',
                      letterSpacing: '0.08em',
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}
                  >
                    {img.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      color: '#C6A15B',
                      fontSize: '0.74rem',
                      letterSpacing: '0.04em',
                      marginTop: '3px'
                    }}
                  >
                    {img.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===================================================================
            4. OUR PHILOSOPHY, MISSION & VISION (3 Luxury Cards)
            =================================================================== */}
        <div style={{ marginBottom: '110px' }}>
          <div style={{ textAlign: 'center', marginBottom: '46px' }}>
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
              CORE FOUNDATIONS
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              OUR PHILOSOPHY, MISSION & VISION
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px'
            }}
          >
            {/* Card 1: Our Philosophy */}
            <div
              style={{
                padding: '40px 32px',
                backgroundColor: '#171717',
                border: '1px solid rgba(198, 161, 91, 0.22)',
                borderRadius: '3px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)'
              }}
              className="gold-border-glow"
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: '1px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  background: 'rgba(198, 161, 91, 0.1)'
                }}
              >
                <Compass size={22} />
              </div>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.3rem',
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                OUR PHILOSOPHY
              </h4>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  letterSpacing: '0.02em'
                }}
              >
                We view styling and beauty care as an authentic expression of individual identity.
                Rather than imposing temporary or uniform trends, we honor each client’s unique features,
                lifestyle, and natural hair texture to craft a look that feels genuinely yours.
              </p>
            </div>

            {/* Card 2: Our Mission */}
            <div
              style={{
                padding: '40px 32px',
                backgroundColor: '#171717',
                border: '1px solid rgba(198, 161, 91, 0.22)',
                borderRadius: '3px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)'
              }}
              className="gold-border-glow"
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: '1px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  background: 'rgba(198, 161, 91, 0.1)'
                }}
              >
                <Target size={22} />
              </div>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.3rem',
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                OUR MISSION
              </h4>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  letterSpacing: '0.02em'
                }}
              >
                To provide the community of Phaltan with an uncompromising unisex salon standard—delivering
                masterful hair, skin, nail, and makeup services with world-class hospitality, thorough consultation,
                and impeccable sanitary rigor in every session.
              </p>
            </div>

            {/* Card 3: Our Vision */}
            <div
              style={{
                padding: '40px 32px',
                backgroundColor: '#171717',
                border: '1px solid rgba(198, 161, 91, 0.22)',
                borderRadius: '3px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)'
              }}
              className="gold-border-glow"
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: '1px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  background: 'rgba(198, 161, 91, 0.1)'
                }}
              >
                <Eye size={22} />
              </div>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.3rem',
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                OUR VISION
              </h4>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  letterSpacing: '0.02em'
                }}
              >
                To be celebrated across Maharashtra as a premier benchmark for unisex salon craftsmanship,
                renowned for setting higher benchmarks in stylistic mastery, conscious formulation choices,
                and an atmosphere of quiet luxury.
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================================
            5. THE FOUR BEAUTY STUDIOS (Interactive Showcase)
            =================================================================== */}
        <div style={{ marginBottom: '110px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              THE FOUR STUDIOS OF <span className="gold-gradient-text">ROOTS</span>
            </h3>
          </div>

          {/* Studio Selector Tabs */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '36px'
            }}
          >
            {studioCategories.map((item) => {
              const isSelected = activeStudio === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveStudio(item.id)}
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
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '3px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.7)'
            }}
          >
            <div style={{ height: '380px', position: 'relative' }}>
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
              style={{
                padding: '36px 36px 36px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '16px'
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
        <div>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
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
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#F8F6F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              WHY CHOOSE <span className="gold-gradient-text">ROOTS STUDIOS</span>
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}
          >
            {pillars.map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '34px 26px',
                  backgroundColor: '#141414',
                  border: '1px solid rgba(198, 161, 91, 0.18)',
                  borderRadius: '3px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transition: 'transform 0.3s ease, border-color 0.3s ease'
                }}
                className="gold-border-glow"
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
