import React, { useState } from 'react';
import { Sparkles, Crown, GlassWater, Flame, Briefcase, Check } from 'lucide-react';

export const MakeupLooksStudio = ({ onDiscoverLook }) => {
  const [selectedStyle, setSelectedStyle] = useState('Bridal Makeup');

  const makeupStyles = [
    {
      id: 'Bridal Makeup',
      title: 'ROYAL BRIDAL GLAMOUR',
      tag: 'MASTER BRIDAL ARTISTRY',
      desc: 'High-definition, photography-calibrated bridal beauty celebrating traditional opulence with modern skin-like radiance and all-day longevity.',
      image: '/images/royal-bridal-glamour.jpg',
      objectPosition: 'center 20%',
      specs: [
        { label: 'Skin Finish', val: 'Velvet Luminous HD' },
        { label: 'Eye Focus', val: 'Sculpted Kohl & Gold Foil' },
        { label: 'Lip Profile', val: 'Bespoke Crimson / Warm Rose' },
        { label: 'Longevity', val: '18-Hour Humidity Proof' },
      ],
    },
    {
      id: 'Party Makeup',
      title: 'EVENING RECEPTION GLAMOUR',
      tag: 'SOIRÉE & CELEBRATION',
      desc: 'Dramatic contouring, sultry smoky eye artistry, and refined lip sculpting engineered to dazzle under chandelier and candlelight.',
      image: '/images/evening-reception-glamour.jpg',
      objectPosition: '52% 20%',
      specs: [
        { label: 'Skin Finish', val: 'Dewy Glass Skin' },
        { label: 'Eye Focus', val: 'Smoky Bronze Shimmer' },
        { label: 'Lip Profile', val: 'Glossy Berry or Nude' },
        { label: 'Longevity', val: '12-Hour All-Night Wear' },
      ],
    },
    {
      id: 'Engagement Makeup',
      title: 'ROMANTIC ENGAGEMENT RADIANCE',
      tag: 'ETHEREAL FINESSE',
      desc: 'Soft-focus pastel aesthetics, soft blush drape, and illuminated cheekbones harmonized to enhance your engagement ensemble.',
      image: '/images/romantic-engagement.jpg',
      specs: [
        { label: 'Skin Finish', val: 'Soft Satin Radiant' },
        { label: 'Eye Focus', val: 'Rose Gold Metallic Accent' },
        { label: 'Lip Profile', val: 'Petal Pink Hydration' },
        { label: 'Longevity', val: '14-Hour Camera Ready' },
      ],
    },
    {
      id: 'Professional Makeup',
      title: 'EDITORIAL & EXECUTIVE POLISH',
      tag: 'CLEAN BEAUTY',
      desc: 'Minimalist perfection for portfolio portraits, editorial shoots, and executive appearances focusing on immaculate, undetectable skin prep.',
      image: '/images/professional-makeup-editorial.jpg?v=2',
      objectPosition: 'center 20%',
      specs: [
        { label: 'Skin Finish', val: 'Natural Skin Micro-Fine' },
        { label: 'Eye Focus', val: 'Defined Lash & Neutral Lid' },
        { label: 'Lip Profile', val: 'Tailored Nude Matte' },
        { label: 'Longevity', val: 'All-Day Studio Wear' },
      ],
    },
  ];

  const activeStyle = makeupStyles.find((m) => m.id === selectedStyle) || makeupStyles[0];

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
          MAKEUP LOOKS <span className="gold-gradient-text">PORTFOLIO</span>
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#A6A097', lineHeight: 1.6 }}>
          Discover our four signature makeup disciplines, designed to elevate individual symmetry for life’s most momentous celebrations.
        </p>
      </div>

      {/* Style Tabs */}
      <div
        className="studio-tabs-row"
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        {makeupStyles.map((item) => {
          const isSelected = selectedStyle === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedStyle(item.id)}
              style={{
                padding: '12px 24px',
                backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.15)' : '#141414',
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
              }}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      {/* Spotlight Feature Layout */}
      <div
        className="studio-spotlight-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '40px',
          backgroundColor: '#121212',
          border: '1px solid rgba(198, 161, 91, 0.25)',
          borderRadius: '3px',
          overflow: 'hidden',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.75)',
        }}
      >
        {/* Left: Look Photography */}
        <div className="studio-spotlight-media" style={{ position: 'relative', height: '460px' }}>
          <img
            src={activeStyle.image}
            alt={activeStyle.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeStyle.objectPosition || 'center',
              display: 'block',
              filter: (activeStyle.id === 'Bridal Makeup' || activeStyle.id === 'Party Makeup' || activeStyle.id === 'Professional Makeup') ? 'brightness(0.96) contrast(1.05)' : 'brightness(0.85) contrast(1.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(18, 18, 18, 0.95) 0%, transparent 60%)',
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
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '4px',
              }}
            >
              {activeStyle.tag}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.35rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {activeStyle.title}
            </div>
          </div>
        </div>

        {/* Right: Technical Spec Breakdown */}
        <div
          className="studio-spotlight-body"
          style={{
            padding: '36px 36px 36px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
              }}
            >
              BEAUTY SPECIFICATION
            </span>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.7rem',
                letterSpacing: '0.06em',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginTop: '6px',
              }}
            >
              {activeStyle.id}
            </h4>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              color: '#A6A097',
              fontSize: '0.9rem',
              lineHeight: 1.7,
            }}
          >
            {activeStyle.desc}
          </p>

          {/* Specs Table */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '14px',
              padding: '16px 0',
              borderTop: '1px solid rgba(198, 161, 91, 0.16)',
              borderBottom: '1px solid rgba(198, 161, 91, 0.16)',
            }}
          >
            {activeStyle.specs.map((sp, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                  {sp.label}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem', color: '#F8F6F0', fontWeight: 600 }}>
                  {sp.val}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onDiscoverLook(`Makeup: ${activeStyle.title}`)}
            className="btn-gold"
            style={{ width: 'fit-content' }}
          >
            <Sparkles size={16} />
            <span>DISCOVER YOUR LOOK</span>
          </button>
        </div>
      </div>
    </div>
  );
};
