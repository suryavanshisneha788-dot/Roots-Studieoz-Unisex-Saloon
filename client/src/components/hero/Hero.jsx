import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Compass, MapPin, ArrowDown, Award, Star } from 'lucide-react';
import { Luxury3DCanvas } from './Luxury3DCanvas.jsx';
import { AnimatedScissorsLogo } from './AnimatedScissorsLogo.jsx';

export const Hero = () => {
  // Parallax tilt state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [normMouse, setNormMouse] = useState({ x: 0, y: 0 });

  // Page entrance sequence trigger
  const [isLoaded, setIsLoaded] = useState(false);

  // Magnetic hover state for BOOK APPOINTMENT button
  const bookBtnRef = useRef(null);
  const [bookBtnOffset, setBookBtnOffset] = useState({ x: 0, y: 0 });
  const [isBookBtnHovered, setIsBookBtnHovered] = useState(false);

  // Hover state for EXPLORE SERVICES button
  const [isExploreHovered, setIsExploreHovered] = useState(false);

  // Hover state for feature cards
  const [hoveredCard, setHoveredCard] = useState(null);

  // Scroll parallax depth state
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Initiate luxury cinematic entrance sequence immediately on mount
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 60);

    const handleScroll = () => {
      // Hardware-optimized 3D vertical parallax tracking for Hero viewport
      if (window.scrollY < window.innerHeight * 1.5) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Smooth mouse move handler for 3D parallax
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    // Normalized from -1 to 1
    const nx = (clientX / innerWidth - 0.5) * 2;
    const ny = (clientY / innerHeight - 0.5) * 2;

    setNormMouse({ x: nx, y: ny });
    setTilt({
      x: nx * 14,
      y: ny * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setNormMouse({ x: 0, y: 0 });
  };

  // Magnetic hover tracking for Book Appointment button
  const handleBookBtnMouseMove = (e) => {
    if (!bookBtnRef.current) return;
    const rect = bookBtnRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    // Subtle magnetic attraction factor (max ~8px pull)
    setBookBtnOffset({
      x: Math.max(-10, Math.min(10, relX * 0.22)),
      y: Math.max(-8, Math.min(8, relY * 0.22)),
    });
  };

  const handleBookBtnMouseLeave = () => {
    setIsBookBtnHovered(false);
    setBookBtnOffset({ x: 0, y: 0 });
  };

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBook = () => {
    const el = document.querySelector('#book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#080808',
        paddingTop: '90px',
        paddingBottom: '60px',
        perspective: '1200px',
      }}
    >
      {/* ======================================================================
          CINEMATIC STYLES & LUXURY 3D KEYFRAMES (SCOPED TO HERO)
         ====================================================================== */}
      <style>{`
        /* Smooth Metallic Gold Shimmer Sweep across Typography */
        @keyframes goldShimmerSweep {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .gold-shimmer-sweep {
          background: linear-gradient(
            110deg,
            #FFF1CD 0%,
            #C6A15B 25%,
            #FFF6DC 48%,
            #E5C77A 54%,
            #C6A15B 75%,
            #906B26 100%
          ) !important;
          background-size: 250% 100% !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          animation: goldShimmerSweep 7s ease-in-out infinite;
        }

        /* Ambient Breathing Radiance */
        @keyframes heroAmbientBreathe {
          0%, 100% {
            opacity: 0.35;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.55;
            transform: translate(-50%, -50%) scale(1.12);
          }
        }

        /* Feature Cards Asynchronous 3D Floating Motion */
        @keyframes heroCardFloatA {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3.5px); }
        }
        @keyframes heroCardFloatB {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes heroCardFloatC {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }

        .hero-card-float-1 { animation: heroCardFloatA 5.6s ease-in-out infinite; }
        .hero-card-float-2 { animation: heroCardFloatB 6.4s ease-in-out infinite 0.6s; }
        .hero-card-float-3 { animation: heroCardFloatC 5.8s ease-in-out infinite 1.2s; }

        /* Button Light Sweep */
        @keyframes heroBtnSweep {
          0% { left: -120%; }
          30%, 100% { left: 160%; }
        }
        .hero-btn-sheen::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -120%;
          width: 80%;
          height: 200%;
          background: linear-gradient(
            105deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            rgba(255, 240, 200, 0.6),
            transparent
          );
          transform: rotate(25deg);
          animation: heroBtnSweep 6.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          pointer-events: none;
        }

        /* Golden Divider Lines Pulse */
        @keyframes heroLineGlow {
          0%, 100% { opacity: 0.55; filter: drop-shadow(0 0 2px rgba(198, 161, 91, 0.3)); }
          50% { opacity: 0.95; filter: drop-shadow(0 0 6px rgba(198, 161, 91, 0.8)); }
        }
        .hero-gold-line {
          animation: heroLineGlow 4s ease-in-out infinite;
        }

        /* Scroll Chevron Bob */
        @keyframes heroScrollBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        .hero-scroll-bob {
          animation: heroScrollBob 2.2s ease-in-out infinite;
        }
      `}</style>

      {/* ======================================================================
          1. LAYER 0: REAL ROOTS STUDIEOZ SALON BUILDING & BEAUTY VISUALS
          Illuminated salon building, architectural lighting, model with flowing hair,
          and luxury gold salon tools on black marble with 3D parallax depth
         ====================================================================== */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url('/images/roots-studieoz-hero-bg.jpg?v=clean'), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          opacity: isLoaded ? 0.94 : 0.15,
          filter: 'brightness(0.96) contrast(1.08) saturate(1.06)',
          transform: `scale(${isLoaded ? 1.03 : 1.08}) translate3d(${tilt.x * 0.35}px, ${(tilt.y * 0.35) + (scrollY * 0.22)}px, 0)`,
          transition: 'opacity 1.4s ease-out, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
          willChange: 'transform, opacity',
        }}
      />

      {/* ======================================================================
          2. LAYER 1: CINEMATIC MATTE BLACK VIGNETTE & DEPTH-OF-FIELD GRADIENTS
         ====================================================================== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 50% 48%, rgba(8, 8, 8, 0.38) 0%, rgba(8, 8, 8, 0.14) 36%, transparent 64%),
            linear-gradient(to bottom, rgba(8, 8, 8, 0.72) 0%, rgba(8, 8, 8, 0.2) 12%, transparent 22%, transparent 80%, rgba(8, 8, 8, 0.35) 92%, rgba(8, 8, 8, 0.88) 100%)
          `,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ======================================================================
          3. LAYER 2: 3D VOLUMETRIC CANVAS ENGINE
          - Realistic 3D Hair Simulation (natural flowing locks & golden silk ribbons)
          - Real Salon Building Architectural Lighting (uplights, glowing signboard, window gleams)
          - Volumetric God Rays & Depth-of-Field Golden Embers
         ====================================================================== */}
      <Luxury3DCanvas mouseX={normMouse.x} mouseY={normMouse.y} />

      {/* ======================================================================
          4. LAYER 3: DYNAMIC AMBIENT CHAMPAGNE SPOTLIGHT BEHIND HEADING
         ====================================================================== */}
      <div
        style={{
          position: 'absolute',
          top: '36%',
          left: '50%',
          transform: `translate(calc(-50% + ${tilt.x * -0.8}px), calc(-50% + ${tilt.y * -0.8}px))`,
          width: '560px',
          height: '320px',
          background: 'radial-gradient(ellipse at center, rgba(198, 161, 91, 0.12) 0%, rgba(198, 161, 91, 0.04) 40%, transparent 70%)',
          filter: 'blur(22px)',
          pointerEvents: 'none',
          borderRadius: '50%',
          opacity: isLoaded ? 0.5 : 0,
          transition: 'opacity 1.8s ease-out, transform 0.4s ease-out',
          zIndex: 3,
          animation: 'heroAmbientBreathe 7s ease-in-out infinite',
        }}
      />

      {/* ======================================================================
          5. LAYER 4: MAIN HERO CONTENT CONTAINER (INTERACTIVE 3D PERSPECTIVE)
         ====================================================================== */}
      <div
        className="container-luxury"
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          paddingTop: '20px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Prestige Studio Badge */}
        <div
          className="hero-prestige-badge"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 22px',
            background: 'rgba(23, 23, 23, 0.88)',
            border: '1px solid rgba(198, 161, 91, 0.35)',
            borderRadius: '40px',
            marginBottom: '32px',
            boxShadow: '0 4px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(198, 161, 91, 0.12)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded
              ? `translate3d(${tilt.x * 0.15}px, ${tilt.y * 0.15}px, 10px)`
              : 'translateY(-20px)',
            transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.4s ease-out',
          }}
        >
          <Sparkles size={14} color="#C6A15B" />
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              fontWeight: 600,
              color: '#EAE5D9',
              textTransform: 'uppercase',
            }}
          >
            HAUTE COIFFURE & ESTHÉTIQUE
          </span>
          <span
            style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              backgroundColor: '#C6A15B',
              boxShadow: '0 0 6px #C6A15B',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: '#C6A15B',
              textTransform: 'uppercase',
            }}
          >
            FLAGSHIP STUDIO
          </span>
        </div>

        {/* ====================================================================
            BRAND MAIN TITLE: ROOTS STUDIEOZ
            - Official brand spelling correction: STUDIOS -> STUDIEOZ
            - Realistic animated 3D metallic salon shears attached directly above both 'O's
            - Cinematic reveal, 3D perspective tilt, metallic gold shine & beveled depth
           ==================================================================== */}
        <h1
          className="hero-main-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 8vw, 6.2rem)',
            fontWeight: 800,
            letterSpacing: '0.12em',
            lineHeight: 1.05,
            marginBottom: '16px',
            textTransform: 'uppercase',
            transform: `perspective(1000px) rotateX(${tilt.y * -0.55}deg) rotateY(${tilt.x * 0.55}deg) translateZ(18px)`,
            transition: 'transform 0.25s ease-out',
            textShadow: `
              0 1px 0 #987834,
              0 2px 0 #7A5F28,
              0 3px 0 #5A4418,
              0 10px 30px rgba(198, 161, 91, 0.32),
              0 20px 50px rgba(0, 0, 0, 0.85)
            `,
            willChange: 'transform',
          }}
        >
          <span
            className="gold-gradient-text gold-shimmer-sweep"
            style={{
              display: 'inline-flex',
              alignItems: 'baseline',
              position: 'relative',
              filter: 'drop-shadow(0 0 14px rgba(198, 161, 91, 0.28))',
              flexWrap: 'wrap',
              justifyContent: 'center',
              columnGap: '0.28em',
            }}
          >
            {/* Word: ROOTS (with scissors seated over both O letters) */}
            <span style={{ display: 'inline-flex', alignItems: 'baseline', position: 'relative' }}>
              {/* Letter R */}
              <span
                style={{
                  display: 'inline-block',
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                  transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.35s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
                }}
              >
                R
              </span>

              {/* Both O letters with the iconic Scissors Logo positioned directly above them */}
              <span
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'baseline',
                }}
              >
                <AnimatedScissorsLogo mouseTilt={tilt} />
                {/* First O */}
                <span
                  style={{
                    display: 'inline-block',
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                    transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.39s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.39s',
                  }}
                >
                  O
                </span>
                {/* Second O */}
                <span
                  style={{
                    display: 'inline-block',
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                    transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.43s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.43s',
                  }}
                >
                  O
                </span>
              </span>

              {/* Letter T */}
              <span
                style={{
                  display: 'inline-block',
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                  transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.47s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.47s',
                }}
              >
                T
              </span>

              {/* Letter S */}
              <span
                style={{
                  display: 'inline-block',
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                  transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.51s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.51s',
                }}
              >
                S
              </span>
            </span>

            {/* Word: STUDIEOZ (Corrected Spelling) */}
            <span style={{ display: 'inline-flex', alignItems: 'baseline' }}>
              {'STUDIEOZ'.split('').map((char, index) => (
                <span
                  key={index}
                  style={{
                    display: 'inline-block',
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.92)',
                    transition: `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${0.55 + index * 0.038}s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${0.55 + index * 0.038}s`,
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        </h1>

        {/* Brand Subtitle */}
        <h2
          className="hero-subtitle"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.95rem, 2.4vw, 1.6rem)',
            fontWeight: 400,
            letterSpacing: '0.35em',
            color: '#F8F6F0',
            textTransform: 'uppercase',
            marginBottom: '18px',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded
              ? `translate3d(${tilt.x * 0.2}px, ${tilt.y * 0.2}px, 12px)`
              : 'translateY(18px)',
            transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.85s, transform 0.4s ease-out',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
          }}
        >
          UNISEX SALOON & BEAUTY STUDIO
        </h2>

        {/* Location Indicator with Animated Golden Flanking Lines */}
        <div
          className="hero-location-bar"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '42px',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded
              ? `translate3d(${tilt.x * 0.15}px, ${tilt.y * 0.15}px, 8px)`
              : 'translateY(14px)',
            transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.95s, transform 0.4s ease-out',
          }}
        >
          <div
            className="hero-gold-line"
            style={{
              height: '1px',
              width: '40px',
              background: 'linear-gradient(90deg, transparent, #C6A15B)',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#C6A15B',
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
              letterSpacing: '0.25em',
              fontWeight: 500,
              textTransform: 'uppercase',
              textShadow: '0 0 10px rgba(198, 161, 91, 0.3)',
            }}
          >
            <MapPin size={16} />
            <span>PHALTAN, MAHARASHTRA</span>
          </div>
          <div
            className="hero-gold-line"
            style={{
              height: '1px',
              width: '40px',
              background: 'linear-gradient(90deg, #C6A15B, transparent)',
            }}
          />
        </div>

        {/* ====================================================================
            INTERACTIVE 3D CTA BUTTONS
            Magnetic pull, 3D elevation, golden shimmer sweep & perimeter glow
           ==================================================================== */}
        <div
          className="hero-btn-group"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            marginBottom: '64px',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 1.05s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) 1.05s',
          }}
        >
          {/* Explore Services Button */}
          <button
            onClick={scrollToServices}
            onMouseEnter={() => setIsExploreHovered(true)}
            onMouseLeave={() => setIsExploreHovered(false)}
            className="btn-outline-gold"
            style={{
              minWidth: '220px',
              position: 'relative',
              overflow: 'hidden',
              transform: isExploreHovered ? 'translateY(-3px) scale(1.02)' : 'translateY(0) scale(1)',
              boxShadow: isExploreHovered
                ? '0 6px 25px rgba(198, 161, 91, 0.35), 0 0 18px rgba(198, 161, 91, 0.2)'
                : 'none',
              borderColor: isExploreHovered ? '#E5C77A' : 'rgba(198, 161, 91, 0.4)',
              transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <Compass
              size={16}
              color="#C6A15B"
              style={{
                transform: isExploreHovered ? 'rotate(45deg)' : 'rotate(0deg)',
                transition: 'transform 0.4s ease',
              }}
            />
            <span>Explore Services</span>
          </button>

          {/* Book Appointment Button with Magnetic 3D Cursor Attraction */}
          <button
            ref={bookBtnRef}
            onClick={scrollToBook}
            onMouseMove={handleBookBtnMouseMove}
            onMouseEnter={() => setIsBookBtnHovered(true)}
            onMouseLeave={handleBookBtnMouseLeave}
            className="btn-gold hero-btn-sheen"
            style={{
              minWidth: '220px',
              position: 'relative',
              transform: isBookBtnHovered
                ? `translate3d(${bookBtnOffset.x}px, ${bookBtnOffset.y - 3}px, 0) scale(1.03)`
                : 'translate3d(0, 0, 0) scale(1)',
              boxShadow: isBookBtnHovered
                ? '0 8px 36px rgba(198, 161, 91, 0.55), 0 0 25px rgba(229, 199, 122, 0.4)'
                : '0 4px 20px rgba(198, 161, 91, 0.25)',
              transition: isBookBtnHovered
                ? 'transform 0.1s ease-out, box-shadow 0.3s ease'
                : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
            }}
          >
            <Sparkles
              size={16}
              style={{
                transform: isBookBtnHovered ? 'scale(1.2) rotate(15deg)' : 'scale(1)',
                transition: 'transform 0.3s ease',
              }}
            />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* ====================================================================
            STUDIO HIGHLIGHTS BAR (FEATURE CARDS)
            Asynchronous 3D floating animation, soft golden icon glow & elevation
           ==================================================================== */}
        <div
          className="hero-highlights-bar"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            width: '100%',
            maxWidth: '960px',
            padding: '24px 30px',
            background: 'rgba(23, 23, 23, 0.76)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(198, 161, 91, 0.24)',
            borderRadius: '2px',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.65), 0 0 25px rgba(198, 161, 91, 0.08)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded
              ? `perspective(1000px) rotateX(${tilt.y * -0.25}deg) rotateY(${tilt.x * 0.25}deg) translateZ(14px)`
              : 'translateY(30px)',
            transition: 'opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1) 1.2s, transform 0.4s ease-out',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Card 1: Unisex Artistry */}
          <div
            className="hero-card-float-1 hero-feature-card"
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
              padding: '8px 10px',
              borderRadius: '4px',
              backgroundColor: hoveredCard === 1 ? 'rgba(198, 161, 91, 0.06)' : 'transparent',
              transform: hoveredCard === 1 ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: hoveredCard === 1 ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: hoveredCard === 1 ? 'rgba(198, 161, 91, 0.22)' : 'rgba(198, 161, 91, 0.1)',
                color: hoveredCard === 1 ? '#E5C77A' : '#C6A15B',
                boxShadow: hoveredCard === 1 ? '0 0 16px rgba(198, 161, 91, 0.45)' : 'none',
                flexShrink: 0,
                transition: 'all 0.3s ease',
              }}
            >
              <Award size={18} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: hoveredCard === 1 ? '#FFFFFF' : '#F8F6F0',
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  transition: 'color 0.3s ease',
                }}
              >
                UNISEX ARTISTRY
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                }}
              >
                Tailored styling for all genders
              </div>
            </div>
          </div>

          {/* Card 2: Bespoke Care */}
          <div
            className="hero-card-float-2 hero-feature-card"
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
              padding: '8px 10px',
              borderRadius: '4px',
              backgroundColor: hoveredCard === 2 ? 'rgba(198, 161, 91, 0.06)' : 'transparent',
              transform: hoveredCard === 2 ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: hoveredCard === 2 ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: hoveredCard === 2 ? 'rgba(198, 161, 91, 0.22)' : 'rgba(198, 161, 91, 0.1)',
                color: hoveredCard === 2 ? '#E5C77A' : '#C6A15B',
                boxShadow: hoveredCard === 2 ? '0 0 16px rgba(198, 161, 91, 0.45)' : 'none',
                flexShrink: 0,
                transition: 'all 0.3s ease',
              }}
            >
              <Star size={18} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: hoveredCard === 2 ? '#FFFFFF' : '#F8F6F0',
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  transition: 'color 0.3s ease',
                }}
              >
                BESPOKE CARE
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                }}
              >
                Premium formulation rituals
              </div>
            </div>
          </div>

          {/* Card 3: Phaltan Studio */}
          <div
            className="hero-card-float-3 hero-feature-card"
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
              padding: '8px 10px',
              borderRadius: '4px',
              backgroundColor: hoveredCard === 3 ? 'rgba(198, 161, 91, 0.06)' : 'transparent',
              transform: hoveredCard === 3 ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: hoveredCard === 3 ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: hoveredCard === 3 ? 'rgba(198, 161, 91, 0.22)' : 'rgba(198, 161, 91, 0.1)',
                color: hoveredCard === 3 ? '#E5C77A' : '#C6A15B',
                boxShadow: hoveredCard === 3 ? '0 0 16px rgba(198, 161, 91, 0.45)' : 'none',
                flexShrink: 0,
                transition: 'all 0.3s ease',
              }}
            >
              <MapPin size={18} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: hoveredCard === 3 ? '#FFFFFF' : '#F8F6F0',
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  transition: 'color 0.3s ease',
                }}
              >
                PHALTAN STUDIO
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#A6A097',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                }}
              >
                Exclusive sanctuary in Maharashtra
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Chevron */}
        <button
          onClick={scrollToServices}
          aria-label="Scroll down to services"
          className="hero-scroll-bob"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#C6A15B',
            cursor: 'pointer',
            marginTop: '36px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            opacity: isLoaded ? 0.85 : 0,
            transition: 'opacity 1s ease 1.4s, color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#FFF')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#C6A15B')}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              textShadow: '0 0 8px rgba(198, 161, 91, 0.3)',
            }}
          >
            DISCOVER
          </span>
          <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
};
