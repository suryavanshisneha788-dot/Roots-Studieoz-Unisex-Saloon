import React from 'react';
import { Sparkles } from 'lucide-react';
import '../../styles/cinematicAnimations.css';

/**
 * Flowing Golden Light Line Transition between sections.
 * Inspired by luxury cinematic atelier reels with animated golden light ray and star crest.
 */
export const CinematicGoldDivider = ({ accent = 'gold' }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '42px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        overflow: 'hidden',
        zIndex: 6,
      }}
      aria-hidden="true"
    >
      {/* Base Subtle Gold Guide Line */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(198, 161, 91, 0.18) 25%, rgba(198, 161, 91, 0.35) 50%, rgba(198, 161, 91, 0.18) 75%, transparent 100%)',
          transform: 'translateY(-50%)',
        }}
      />

      {/* Flowing Golden Light Ray Beam */}
      <div
        className="flowing-light-beam"
        style={{
          position: 'absolute',
          top: '50%',
          left: '10%',
          right: '10%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(198, 161, 91, 0.3) 20%, #FFF4D0 50%, #C6A15B 80%, transparent 100%)',
          transform: 'translateY(-50%)',
          filter: 'drop-shadow(0 0 8px rgba(198, 161, 91, 0.8))',
        }}
      />

      {/* Central Sparkling Diamond Star Crest */}
      <div
        className="gold-star-pulse"
        style={{
          position: 'relative',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#080808',
          border: '1px solid rgba(198, 161, 91, 0.5)',
          color: '#C6A15B',
          zIndex: 2,
          boxShadow: '0 0 16px rgba(198, 161, 91, 0.35)',
        }}
      >
        <Sparkles size={11} color="#FFF1CD" />
      </div>
    </div>
  );
};
