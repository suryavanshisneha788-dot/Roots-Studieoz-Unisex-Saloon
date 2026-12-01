import React, { useState } from 'react';
import { Sparkles, Droplets, Shield, HeartHandshake, Check, Eye } from 'lucide-react';

export const SkinBeautyStudio = ({ onDiscoverLook }) => {
  const [selectedCategory, setSelectedCategory] = useState('Radiance Glow');

  const skinCategories = [
    {
      id: 'Radiance Glow',
      title: 'RADIANCE & LUMINOUS GLOW',
      subtitle: 'Cellular Vitality & Vitamin Infusions',
      desc: 'Formulated to restore tired or dull complexions through gentle enzymatic micro-exfoliation and intense antioxidant botanical serum infusions.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      benefits: ['Instant dewy luminosity', 'Refines skin tone balance', 'Pre-celebration radiance', 'Zero invasive downtime'],
      ritual: 'Enzymatic Cleanse &bull; Radiance Serum &bull; Gold Shimmer Mask',
    },
    {
      id: 'Deep Hydration',
      title: 'CELLULAR HYDRATION & RECOVERY',
      subtitle: 'Hyaluronic Quench & Barrier Repair',
      desc: 'An intensive moisture reservoir treatment designed to counter moisture-loss, environmental dry winds, and stressed epidermal barriers.',
      image: '/images/deep-hydration.jpg',
      objectPosition: 'center 25%',
      benefits: ['Plumping hyaluronic infusion', 'Restores lipid barrier protection', 'Calms tightness & redness', 'Long-lasting soft suppleness'],
      ritual: 'Thermal Mist &bull; Multi-Molecular HA &bull; Moisture Lock Barrier',
    },
    {
      id: 'Purifying Detox',
      title: 'DEEP PORE CLARIFYING & DETOX',
      subtitle: 'Sebum Normalization & Oxygenation',
      desc: 'Targeted clarifying protocol to decongest stubborn pores, eliminate impurities, and restore clean clarity without stripping skin oils.',
      image: '/images/purifying-detox.jpg',
      objectPosition: 'center 25%',
      benefits: ['Thorough extraction hygiene', 'Refined pore visibility', 'Anti-pollution defense', 'Matte, fresh finish'],
      ritual: 'Steam Softening &bull; Ultrasonic Decongest &bull; Soothing Clay',
    },
    {
      id: 'Barrier Care',
      title: 'CALMING & SENSITIVE DEFENSE',
      subtitle: 'Gentle Botanical Fortification',
      desc: 'Hypoallergenic soothing care curated for easily reactive or inflamed skin, focusing on cooling chamomile and ceramide nourishment.',
      image: '/images/barrier-care.jpg',
      objectPosition: 'center 25%',
      benefits: ['Soothes environmental sensitivity', 'Gentle non-abrasive touches', 'Reinforces barrier resilience', 'Dermatologist-aligned care'],
      ritual: 'Cooling Compress &bull; Centella Infusion &bull; Calming Ceramide Veil',
    },
  ];

  const activeData = skinCategories.find((c) => c.id === selectedCategory) || skinCategories[0];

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
          SKIN BEAUTY <span className="gold-gradient-text">DISCOVERY</span>
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#A6A097', lineHeight: 1.6 }}>
          Discover specialized facial rituals and skincare philosophies tailored to nurture and restore your skin’s cellular equilibrium.
        </p>
      </div>

      {/* Category Selection Tabs */}
      <div
        className="studio-tabs-row"
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        {skinCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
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
              {cat.id}
            </button>
          );
        })}
      </div>

      {/* Active Ritual Spotlight Display */}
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
        {/* Left: Atmospheric Photography */}
        <div className="studio-spotlight-media" style={{ position: 'relative', height: '440px' }}>
          <img
            src={activeData.image}
            alt={activeData.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=1200&q=85';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeData.objectPosition || 'center',
              display: 'block',
              filter: activeData.id === 'Radiance Glow' ? 'brightness(0.85) contrast(1.1)' : 'brightness(0.96) contrast(1.05)',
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
              RITUAL PROTOCOL
            </span>
            <div
              dangerouslySetInnerHTML={{ __html: activeData.ritual }}
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1rem',
                letterSpacing: '0.04em',
                marginTop: '4px',
              }}
            />
          </div>
        </div>

        {/* Right: Detailed Specifications */}
        <div
          className="studio-spotlight-body"
          style={{
            padding: '36px 36px 36px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '18px',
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
              ESTHETIC DISCOVERY
            </span>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.6rem',
                letterSpacing: '0.06em',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginTop: '6px',
                marginBottom: '4px',
              }}
            >
              {activeData.title}
            </h4>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.82rem',
                letterSpacing: '0.12em',
                color: '#EAE5D9',
                textTransform: 'uppercase',
              }}
            >
              {activeData.subtitle}
            </div>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              color: '#A6A097',
              fontSize: '0.9rem',
              lineHeight: 1.7,
            }}
          >
            {activeData.desc}
          </p>

          {/* Key Benefits */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
              margin: '8px 0',
            }}
          >
            {activeData.benefits.map((benefit, bIdx) => (
              <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={15} color="#C6A15B" />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.82rem',
                    color: '#EAE5D9',
                    letterSpacing: '0.02em',
                  }}
                >
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onDiscoverLook(`Skin Ritual: ${activeData.title}`)}
            className="btn-gold"
            style={{ marginTop: '10px', width: 'fit-content' }}
          >
            <Sparkles size={16} />
            <span>DISCOVER YOUR LOOK</span>
          </button>
        </div>
      </div>
    </div>
  );
};
