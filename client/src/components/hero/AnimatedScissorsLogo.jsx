import React from 'react';

/**
 * AnimatedScissorsLogo
 * Authentic 3D Metallic Salon Shears symbol placed directly above the "OO" of ROOTS
 * Exactly matching the real ROOTS STUDIEOZ salon storefront signboard in Image 1.
 *
 * Features:
 * - Detailed 3D metallic champagne gold finishing with specular edge bevels.
 * - Precision pivot screw with jeweled gold core.
 * - Smooth, natural opening and closing (cutting) animation loop.
 * - Subtle 3D lighting glint sweep across the blades.
 * - Responsive sizing using `em` units to scale seamlessly with the font size.
 */
export const AnimatedScissorsLogo = ({ mouseTilt = { x: 0, y: 0 } }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '82%',
        left: '50%',
        transform: `translateX(-50%) perspective(600px) rotateY(${mouseTilt.x * 0.4}deg) rotateX(${mouseTilt.y * -0.4}deg)`,
        width: '1.25em',
        height: '1.35em',
        pointerEvents: 'none',
        zIndex: 5,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.7)) drop-shadow(0 0 12px rgba(198, 161, 91, 0.45))',
        transition: 'transform 0.25s ease-out',
      }}
      aria-hidden="true"
    >
      <style>{`
        /* Realistic Scissors Opening and Closing Animation */
        @keyframes scissorBladeLeft {
          0%, 100% {
            transform: rotate(-6deg);
          }
          35% {
            transform: rotate(-13deg);
          }
          60% {
            transform: rotate(1deg);
          }
          75% {
            transform: rotate(-6deg);
          }
        }

        @keyframes scissorBladeRight {
          0%, 100% {
            transform: rotate(6deg);
          }
          35% {
            transform: rotate(13deg);
          }
          60% {
            transform: rotate(-1deg);
          }
          75% {
            transform: rotate(6deg);
          }
        }

        @keyframes scissorGlintSweep {
          0%, 40% {
            opacity: 0;
            transform: translateY(10px) scale(0.6);
          }
          58% {
            opacity: 1;
            transform: translateY(-8px) scale(1.3);
          }
          75%, 100% {
            opacity: 0;
            transform: translateY(-24px) scale(0.8);
          }
        }

        .scissor-blade-left {
          transform-origin: 50% 64%;
          animation: scissorBladeLeft 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .scissor-blade-right {
          transform-origin: 50% 64%;
          animation: scissorBladeRight 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .scissor-spark-glint {
          animation: scissorGlintSweep 3.6s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 120 130"
        style={{
          width: '100%',
          height: '100%',
          overflow: 'visible',
        }}
      >
        <defs>
          {/* Metallic Champagne Gold Gradients */}
          <linearGradient id="scissorGoldA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D0" />
            <stop offset="25%" stopColor="#E5C77A" />
            <stop offset="55%" stopColor="#C6A15B" />
            <stop offset="85%" stopColor="#8A6720" />
            <stop offset="100%" stopColor="#5E430F" />
          </linearGradient>

          <linearGradient id="scissorGoldB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#E5C77A" />
            <stop offset="60%" stopColor="#C6A15B" />
            <stop offset="90%" stopColor="#7A5A18" />
            <stop offset="100%" stopColor="#4A3408" />
          </linearGradient>

          <linearGradient id="scissorEdge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFF1C2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C6A15B" stopOpacity="0.2" />
          </linearGradient>

          <radialGradient id="scissorPivotJewel" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#E5C77A" />
            <stop offset="80%" stopColor="#C6A15B" />
            <stop offset="100%" stopColor="#4A3408" />
          </radialGradient>
        </defs>

        {/* ==============================================================
            LEFT ARM: Left Finger Ring & Blade pointing upward
           ============================================================== */}
        <g className="scissor-blade-left">
          {/* Left Finger Ring (Rests directly above first 'O') */}
          <path
            d="M 34 116 C 22 116 14 104 14 91 C 14 78 23 68 35 68 C 45 68 53 77 54 88 L 60 83 L 56 75 C 53 69 51 60 52 50 L 58 10 C 58.5 7 60 7 60.5 10 L 61 50 C 61 58 59 66 57 74 L 54 88 C 51 100 45 116 34 116 Z"
            fill="url(#scissorGoldA)"
            stroke="#987834"
            strokeWidth="0.8"
          />

          {/* Left Finger Hole cutout */}
          <ellipse
            cx="34"
            cy="92"
            rx="11"
            ry="14"
            fill="#080808"
            stroke="#E5C77A"
            strokeWidth="1.2"
          />

          {/* Left Finger Tang / Rest */}
          <path
            d="M 23 105 C 17 110 11 118 7 122 C 6 123 7 124 9 123 C 14 120 20 114 24 107 Z"
            fill="url(#scissorGoldA)"
          />

          {/* Left Blade Sharp Cutting Edge Bevel */}
          <path
            d="M 58 10 L 60 52 C 59.5 52 58.8 30 58 10 Z"
            fill="url(#scissorEdge)"
          />
        </g>

        {/* ==============================================================
            RIGHT ARM: Right Thumb Ring & Blade pointing upward
           ============================================================== */}
        <g className="scissor-blade-right">
          {/* Right Thumb Ring (Rests directly above second 'O') */}
          <path
            d="M 86 116 C 98 116 106 104 106 91 C 106 78 97 68 85 68 C 75 68 67 77 66 88 L 60 83 L 64 75 C 67 69 69 60 68 50 L 62 10 C 61.5 7 60 7 59.5 10 L 59 50 C 59 58 61 66 63 74 L 66 88 C 69 100 75 116 86 116 Z"
            fill="url(#scissorGoldB)"
            stroke="#987834"
            strokeWidth="0.8"
          />

          {/* Right Finger Hole cutout */}
          <ellipse
            cx="86"
            cy="92"
            rx="11"
            ry="14"
            fill="#080808"
            stroke="#E5C77A"
            strokeWidth="1.2"
          />

          {/* Right Blade Sharp Cutting Edge Bevel */}
          <path
            d="M 62 10 L 60 52 C 60.5 52 61.2 30 62 10 Z"
            fill="url(#scissorEdge)"
          />
        </g>

        {/* ==============================================================
            PRECISION GOLD PIVOT SCREW (CENTER)
           ============================================================== */}
        <circle
          cx="60"
          cy="77"
          r="4.5"
          fill="url(#scissorPivotJewel)"
          stroke="#FFFFFF"
          strokeWidth="0.8"
          filter="drop-shadow(0 0 4px rgba(229, 199, 122, 0.8))"
        />
        <circle cx="60" cy="77" r="1.8" fill="#5E430F" />

        {/* ==============================================================
            SPECULAR LIGHT GLINT (TRAVELS UP BLADES DURING SNIP)
           ============================================================== */}
        <g className="scissor-spark-glint">
          <circle cx="60" cy="30" r="3" fill="#FFFFFF" filter="drop-shadow(0 0 6px #FFF6D8)" />
          <line x1="53" y1="30" x2="67" y2="30" stroke="#FFFFFF" strokeWidth="0.8" />
          <line x1="60" y1="23" x2="60" y2="37" stroke="#FFFFFF" strokeWidth="0.8" />
        </g>
      </svg>
    </div>
  );
};
