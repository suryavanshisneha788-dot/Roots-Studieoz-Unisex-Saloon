import React, { useState } from 'react';
import { Sparkles, Scissors, Droplets, Heart, Palette, CheckCircle, X, MapPin, Calendar } from 'lucide-react';
import { HairMakeoverStudio } from './HairMakeoverStudio.jsx';
import { SkinBeautyStudio } from './SkinBeautyStudio.jsx';
import { NailArtStudio } from './NailArtStudio.jsx';
import { MakeupLooksStudio } from './MakeupLooksStudio.jsx';
import { useCinematicScroll } from '../../hooks/useCinematicScroll.js';

export const VirtualStudioSection = () => {
  const [activeTab, setActiveTab] = useState('hair');
  const [discoveredLook, setDiscoveredLook] = useState(null);
  const [headerRef, isHeaderRevealed] = useCinematicScroll(0.12);
  const [studioRef, isStudioRevealed] = useCinematicScroll(0.12);

  const tabs = [
    { id: 'hair', label: 'HAIR MAKEOVER', icon: <Scissors size={18} /> },
    { id: 'skin', label: 'SKIN BEAUTY', icon: <Droplets size={18} /> },
    { id: 'nails', label: 'NAIL ART', icon: <Heart size={18} /> },
    { id: 'makeup', label: 'MAKEUP LOOKS', icon: <Palette size={18} /> },
  ];

  const handleDiscoverLook = (lookSummary) => {
    setDiscoveredLook(lookSummary);
  };

  const handleModalBookClick = () => {
    setDiscoveredLook(null);
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="virtual-studio"
      style={{
        backgroundColor: '#060606',
        padding: '65px 0 75px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.18)',
        borderBottom: '1px solid rgba(198, 161, 91, 0.18)',
        overflow: 'hidden',
      }}
    >
      {/* Background Ambience */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(198, 161, 91, 0.08) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal-fade-up ${isHeaderRevealed ? 'is-revealed' : ''}`}
          style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 32px' }}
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
              marginBottom: '12px',
            }}
          >
            <Sparkles size={14} />
            <span>INTERACTIVE STYLE DISCOVERY</span>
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
            VIRTUAL BEAUTY <span className="gold-gradient-text">STUDIO</span>
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              color: '#A6A097',
              lineHeight: 1.7,
              letterSpacing: '0.03em',
            }}
          >
            Explore our curated lookbooks, experiment with hair silhouettes and tones, discover advanced skincare rituals, and curate your personalized beauty aesthetic before visiting ROOTS STUDIEOZ in Phaltan.
          </p>
        </div>

        {/* Studio Discovery Navigation Tabs */}
        <div
          className="virtual-studio-tabs"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '32px',
          }}
        >
          {tabs.map((tab, tIdx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`reveal-zoom-in reveal-delay-${tIdx + 1}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 26px',
                  backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.16)' : '#121212',
                  color: isSelected ? '#C6A15B' : '#EAE5D9',
                  border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.16em',
                  fontWeight: isSelected ? 700 : 500,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isSelected ? '0 0 25px rgba(198, 161, 91, 0.2)' : 'none',
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Studio Viewport */}
        <div ref={studioRef} className={`reveal-zoom-in ${isStudioRevealed ? 'is-revealed' : ''}`}>
          {activeTab === 'hair' && <HairMakeoverStudio onDiscoverLook={handleDiscoverLook} />}
          {activeTab === 'skin' && <SkinBeautyStudio onDiscoverLook={handleDiscoverLook} />}
          {activeTab === 'nails' && <NailArtStudio onDiscoverLook={handleDiscoverLook} />}
          {activeTab === 'makeup' && <MakeupLooksStudio onDiscoverLook={handleDiscoverLook} />}
        </div>

      </div>

      {/* Discovered Look Modal Dialog */}
      {discoveredLook && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              backgroundColor: '#121212',
              border: '1px solid #C6A15B',
              borderRadius: '3px',
              maxWidth: '540px',
              width: '100%',
              padding: '40px 32px',
              position: 'relative',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(198, 161, 91, 0.2)',
              textAlign: 'center',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setDiscoveredLook(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'transparent',
                border: 'none',
                color: '#A6A097',
                cursor: 'pointer',
                padding: '6px',
              }}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Emblem */}
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                border: '1px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C6A15B',
                margin: '0 auto 20px',
                background: 'rgba(198, 161, 91, 0.1)',
              }}
            >
              <Sparkles size={24} />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                letterSpacing: '0.24em',
                color: '#C6A15B',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '8px',
              }}
            >
              YOUR CURATED STYLE PROFILE
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.7rem',
                letterSpacing: '0.06em',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              LOOK DISCOVERED
            </h3>

            {/* Selected Profile Tag */}
            <div
              style={{
                padding: '16px 20px',
                backgroundColor: 'rgba(198, 161, 91, 0.08)',
                border: '1px solid rgba(198, 161, 91, 0.28)',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                color: '#F8F6F0',
                fontSize: '1rem',
                fontWeight: 600,
                marginBottom: '20px',
              }}
            >
              {discoveredLook}
            </div>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                color: '#A6A097',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                marginBottom: '28px',
              }}
            >
              Our master stylists and estheticians at ROOTS STUDIEOZ in Phaltan bring your personalized aesthetic to life through dedicated one-on-one consultation.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <button
                onClick={handleModalBookClick}
                className="btn-gold"
                style={{ width: '100%', padding: '14px' }}
              >
                <Calendar size={16} />
                <span>BOOK THIS CONSULTATION</span>
              </button>

              <button
                onClick={() => setDiscoveredLook(null)}
                className="btn-outline-gold"
                style={{ width: '100%', padding: '12px' }}
              >
                <span>CONTINUE EXPLORING</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
