import React, { useState, useRef } from 'react';
import { ArrowUpRight, Sparkles, Scissors, Eye, Heart, Flame } from 'lucide-react';

const CategoryCardItem = ({ category, index }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.28,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id={category.id}
      style={{
        position: 'relative',
        height: '480px',
        borderRadius: '3px',
        overflow: 'hidden',
        backgroundColor: '#171717',
        border: '1px solid rgba(198, 161, 91, 0.22)',
        transform,
        transition: 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1), border-color 0.4s ease, box-shadow 0.4s ease',
        cursor: 'pointer',
        boxShadow: '0 16px 36px rgba(0, 0, 0, 0.65)',
      }}
      className="gold-border-glow"
    >
      {/* Background High-End Photography */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${category.image})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease',
          filter: 'brightness(0.72) contrast(1.1)',
        }}
      />

      {/* 3D Dynamic Glare Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 241, 205, ${glare.opacity}) 0%, transparent 65%)`,
          pointerEvents: 'none',
          mixBlendMode: 'overlay',
          transition: 'opacity 0.2s ease',
        }}
      />

      {/* Dark Luxury Gradient Veil */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, #080808 0%, rgba(8, 8, 8, 0.82) 45%, rgba(23, 23, 23, 0.25) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Card Header Elements */}
      <div
        style={{
          position: 'absolute',
          top: '24px',
          left: '24px',
          right: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            fontWeight: 700,
            color: '#080808',
            background: 'linear-gradient(135deg, #F8DE97 0%, #C6A15B 100%)',
            padding: '5px 12px',
            borderRadius: '2px',
            textTransform: 'uppercase',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          }}
        >
          {category.badge}
        </span>

        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            backgroundColor: 'rgba(8, 8, 8, 0.75)',
            border: '1px solid rgba(198, 161, 91, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#C6A15B',
            backdropFilter: 'blur(8px)',
          }}
        >
          {category.icon}
        </div>
      </div>

      {/* Card Body Content */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '28px 24px',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            letterSpacing: '0.25em',
            color: '#C6A15B',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {category.eyebrow}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.45rem',
            letterSpacing: '0.08em',
            color: '#F8F6F0',
            fontWeight: 700,
            lineHeight: 1.25,
            textTransform: 'uppercase',
          }}
        >
          {category.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            color: '#A6A097',
            lineHeight: 1.5,
            marginTop: '4px',
            marginBottom: '10px',
          }}
        >
          {category.description}
        </p>

        {/* Action Button */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#C6A15B',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.78rem',
            letterSpacing: '0.18em',
            fontWeight: 600,
            textTransform: 'uppercase',
            marginTop: '4px',
            paddingTop: '12px',
            borderTop: '1px solid rgba(198, 161, 91, 0.18)',
          }}
        >
          <span>Explore Experiences</span>
          <ArrowUpRight size={16} />
        </div>
      </div>
    </div>
  );
};

export const CategoryCards = () => {
  const categories = [
    {
      id: 'hair',
      title: 'HAIR – STYLE & TRANSFORMATION',
      eyebrow: 'PRECISION COIFFURE',
      badge: 'SIGNATURE CRAFT',
      description: 'Precision unisex cuts, bespoke color artistry, restorative treatments, and texturing tailored to elevate your individuality.',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80',
      icon: <Scissors size={18} />,
    },
    {
      id: 'skin',
      title: 'SKIN – CARE & GLOW',
      eyebrow: 'RADIANCE ESTHÉTIQUE',
      badge: 'LUMINOUS RITUALS',
      description: 'Advanced clinical esthetics, deep cellular hydration, and revitalizing rituals designed for an enduring, healthy glow.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
      icon: <Sparkles size={18} />,
    },
    {
      id: 'nails',
      title: 'NAILS – ART & ELEGANCE',
      eyebrow: 'HAUTE MANICURE',
      badge: 'BESPOKE FINESSE',
      description: 'Couture extensions, minimalist and editorial nail art, restorative treatments, and luxurious spa manicures & pedicures.',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80',
      icon: <Heart size={18} />,
    },
    {
      id: 'makeup',
      title: 'MAKEUP – GLAMOUR & BEAUTY',
      eyebrow: 'COUTURE BEAUTY',
      badge: 'BRIDAL & EDITORIAL',
      description: 'High-definition bridal glam, red carpet artistry, and bespoke beauty transformations crafted for life’s most celebrated moments.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      icon: <Flame size={18} />,
    },
  ];

  return (
    <section
      id="services"
      style={{
        padding: '100px 0 120px',
        backgroundColor: '#080808',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.15)',
      }}
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '780px',
            margin: '0 auto 64px',
          }}
        >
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
              marginBottom: '12px',
            }}
          >
            <Sparkles size={14} />
            <span>EXCELLENCE IN CRAFT</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
              color: '#F8F6F0',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            CURATED <span className="gold-gradient-text">EXPERIENCES</span>
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.95rem',
              color: '#A6A097',
              lineHeight: 1.7,
              letterSpacing: '0.04em',
            }}
          >
            Explore our four core disciplines at ROOTS STUDIOS in Phaltan. Each craft is performed by passionate stylists using premier international formulations.
          </p>
        </div>

        {/* 4 Category Preview Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          {categories.map((cat, idx) => (
            <CategoryCardItem key={cat.id} category={cat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
