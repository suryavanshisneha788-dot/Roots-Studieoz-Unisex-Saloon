import React, { useState, useEffect } from 'react';
import { Sparkles, Check, Calendar, X, ArrowRight, ShieldCheck } from 'lucide-react';

export const NailArtStudio = ({ onDiscoverLook }) => {
  const [selectedShape, setSelectedShape] = useState('Almond');
  const [selectedColor, setSelectedColor] = useState('Champagne Nude');
  const [isImageTransitioning, setIsImageTransitioning] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const shapes = [
    { 
      name: 'Almond', 
      desc: 'Slim, tapered sides with rounded pointed tips',
      profile: 'Tapered Oval Peak',
    },
    { 
      name: 'Coffin', 
      desc: 'Long tapered sides with a flat square tip',
      profile: 'Ballerina Tapered Flat Tip',
    },
    { 
      name: 'Stiletto', 
      desc: 'Long, sharply pointed nail tips',
      profile: 'Audacious Pointed Claws',
    },
    { 
      name: 'Square', 
      desc: 'Straight parallel sides with flat square tips',
      profile: 'Architectural Crisp 90° Tips',
    },
    { 
      name: 'Oval', 
      desc: 'Naturally curved sides with rounded oval tips',
      profile: 'Gentle Natural Curved Contour',
    },
    { 
      name: 'Squoval', 
      desc: 'Straight sides with softly rounded square corners',
      profile: 'Hybrid Square-Oval Balance',
    },
  ];

  const nailColors = [
    { name: 'Champagne Nude', hex: '#D6C2A5', finish: 'Lustrous Sheen', accent: 'Liquid Gold Luminance' },
    { name: 'Velvet Rouge', hex: '#5E1920', finish: 'Deep Opulent Gloss', accent: 'Bespoke Crimson Lacquer' },
    { name: 'Pure Pearl', hex: '#F2EDE4', finish: 'Iridescent Mineral', accent: 'Opal Chromatic Glaze' },
    { name: 'Obsidian Noir', hex: '#111111', finish: 'Matte & High-Gloss Duo', accent: 'Midnight Velvet Reflection' },
    { name: 'Frosted Rose', hex: '#D99B9B', finish: 'Soft Editorial Nude', accent: 'Blush Micro-Shimmer' },
    { name: 'Metallic Bronze', hex: '#9E7B35', finish: 'Burnished Gold Foil', accent: 'Hand-Gilded Metallic Leaf' },
  ];

  // Comprehensive 36-combination lookup catalog (6 shapes × 6 finishes = 36 unique photographs)
  // Every shape + colour selection maps to its exact matching shape and polish image
  const nailCatalog = {
    // 1. ALMOND COMBINATIONS (Slim, tapered sides with rounded pointed tips)
    'Almond__Champagne Nude': {
      image: '/images/nails/almond-champagne.jpg?v=3',
      designTitle: 'Minimalist Champagne Glaze',
      style: 'Slender Almond Apex with Liquid Champagne Sheen',
      ritual: 'Russian Manicure Cuticle Care + Haute Gel Sculpt + Champagne Lustre Seal',
      badge: 'SIGNATURE BESTSELLER',
    },
    'Almond__Velvet Rouge': {
      image: '/images/nails/almond-rouge.jpg?v=3',
      designTitle: 'Velvet Crimson Almond Splendor',
      style: 'Deep Wine Glaze on Slender Contoured Nails',
      ritual: 'Signature Apex Architecture + Rich Pigment Layering + Glass Topcoat',
      badge: 'ROYAL OPULENCE',
    },
    'Almond__Pure Pearl': {
      image: '/images/nails/almond-pearl.jpg?v=3',
      designTitle: 'Luminescent Almond Pearl Mirage',
      style: 'Tapered Almond Silhouette with Iridescent Chrome Powder',
      ritual: 'Silk Foundation Base + Iridescent Pearl Infusion + High Gloss UV Cure',
      badge: 'ETHEREAL CHIC',
    },
    'Almond__Obsidian Noir': {
      image: '/images/nails/almond-noir.jpg?v=3',
      designTitle: 'Obsidian Night Almond Statement',
      style: 'Tapered Matte & High-Gloss Duo Jet Black Polish',
      ritual: 'Deep Matte Base with Ultra-Gloss Accent Tips + Keratin Infusion',
      badge: 'HAUTE AVANT-GARDE',
    },
    'Almond__Frosted Rose': {
      image: '/images/nails/almond-rose.jpg?v=3',
      designTitle: 'Blushing Almond Petal Lustre',
      style: 'Soft Editorial Rose Glaze on Elongated Slender Tips',
      ritual: 'Gentle Cuticle Detailing + Semi-Sheer Rose Base + Satin Glass Seal',
      badge: 'ROMANTIC LUXE',
    },
    'Almond__Metallic Bronze': {
      image: '/images/nails/almond-bronze.jpg?v=3',
      designTitle: 'Gilded Bronze Almond Foil Accents',
      style: 'Burnished Bronze Gold Embellishments on Tapered Nails',
      ritual: 'Hand-Placed Metallic Bronze Finish + Sculpted Apex Polish',
      badge: 'EDITORIAL GLAMOUR',
    },

    // 2. COFFIN COMBINATIONS (Long tapered sides with a flat square tip)
    'Coffin__Champagne Nude': {
      image: '/images/nails/coffin-champagne.jpg?v=3',
      designTitle: 'Architectural Champagne Ballerina',
      style: 'Tapered Flat-Tip Coffin Silhouette with Nude Chrome',
      ritual: 'Precision Ballerina Filing + High-Pigment Champagne Glaze',
      badge: 'MODERN MINIMALISM',
    },
    'Coffin__Velvet Rouge': {
      image: '/images/nails/coffin-rouge.jpg?v=3',
      designTitle: 'Haute Velvet Ballerina Rouge',
      style: 'Couture Coffin Silhouette in Deep Burgundy Wine',
      ritual: 'Signature C-Curve Sculpt + Multi-Layer Crimson Pigment + Diamond Seal',
      badge: 'EDITORIAL SHOWPIECE',
    },
    'Coffin__Pure Pearl': {
      image: '/images/nails/coffin-pearl.jpg?v=3',
      designTitle: 'Iridescent Coffin Glaze',
      style: 'Ballerina Contour with Chromatic Mineral Pearl Sheen',
      ritual: 'Russian Manicure Detailing + Pearlized Powder Burnish + Glass Coat',
      badge: 'LUMINOUS COUTURE',
    },
    'Coffin__Obsidian Noir': {
      image: '/images/nails/coffin-noir.jpg?v=3',
      designTitle: 'Midnight Obsidian Coffin Luxe',
      style: 'Audacious Ballerina Black Mirror Finish',
      ritual: 'Structural Gel Extension + Triple Obsidian Pigment + High-Shine UV Top',
      badge: 'DRAMATIC EDGE',
    },
    'Coffin__Frosted Rose': {
      image: '/images/nails/coffin-rose.jpg?v=3',
      designTitle: 'Frosted Rose Ballerina Elegance',
      style: 'Tapered Coffin Nails with Delicate Blush Satin Glow',
      ritual: 'Cuticle Refining Ritual + Soft Rose Micro-Shimmer + Gel Apex Care',
      badge: 'SUBTLE SOPHISTICATION',
    },
    'Coffin__Metallic Bronze': {
      image: '/images/nails/coffin-bronze.jpg?v=3',
      designTitle: 'Burnished Bronze Coffin Opulence',
      style: 'Sculpted Coffin Nails with Molten Bronze & Foil Accents',
      ritual: 'Hand-Sculpted Inlay + Metallic Chrome Pigment + Reinforced Seal',
      badge: 'METALLIC LUXURY',
    },

    // 3. STILETTO COMBINATIONS (Long, sharply pointed nail tips)
    'Stiletto__Champagne Nude': {
      image: '/images/nails/stiletto-champagne.jpg?v=3',
      designTitle: 'Champagne Stiletto Luminescence',
      style: 'Fierce Tapered Point with Subtle Champagne Sheen',
      ritual: 'Reinforced Apex Sculpt + Natural Champagne Nude + Crystal Topcoat',
      badge: 'FIERCE ELEGANCE',
    },
    'Stiletto__Velvet Rouge': {
      image: '/images/nails/stiletto-rouge.jpg?v=3',
      designTitle: 'Vamp Velvet Stiletto Dagger',
      style: 'Dramatic Sharp Silhouette in Deep Opulent Wine',
      ritual: 'Acro-gel Stiletto Sculpt + Rich Velvet Rouge Enamel + High Gloss Seal',
      badge: 'HIGH-FASHION ICON',
    },
    'Stiletto__Pure Pearl': {
      image: '/images/nails/stiletto-pearl.jpg?v=3',
      designTitle: 'Chromatic Pearl Stiletto Claws',
      style: 'Sharp Modern Claws with Ethereal Pearl Glow',
      ritual: 'Structural Point Apex + Pearlescent Chrome Rub + Scratch-Proof Seal',
      badge: 'FUTURISTIC LUXE',
    },
    'Stiletto__Obsidian Noir': {
      image: '/images/nails/stiletto-noir.jpg?v=3',
      designTitle: 'Obsidian Noir Stiletto Haute Couture',
      style: 'Razor-Sharp Pointed Claws in High-Gloss Black',
      ritual: 'High-Density Gel Structure + Mirror Black Enamel + Ultra-Hard UV Seal',
      badge: 'PURE AVANT-GARDE',
    },
    'Stiletto__Frosted Rose': {
      image: '/images/nails/stiletto-rose.jpg?v=3',
      designTitle: 'Frosted Rose Stiletto Romance',
      style: 'Tapered Point with Soft Blush Shimmer Glaze',
      ritual: 'Precision Tip Shaping + Sheer Frosted Rose Hue + Satin Shine',
      badge: 'REFINED DRAMA',
    },
    'Stiletto__Metallic Bronze': {
      image: '/images/nails/stiletto-bronze.jpg?v=3',
      designTitle: 'Burnished Gold Stiletto Royalty',
      style: 'Sharp High-Fashion Statement with Gilded Bronze Foil',
      ritual: 'Sculpted Acrylic Base + 24K Bronze Foil Layering + Diamond Gloss Shield',
      badge: 'SIGNATURE SHOWCASE',
    },

    // 4. SQUARE COMBINATIONS (Straight parallel sides with sharp, flat square tips)
    'Square__Champagne Nude': {
      image: '/images/nails/square-champagne.jpg?v=3',
      designTitle: 'Classic Champagne Geometric Square',
      style: 'Crisp 90° Corners with Sleek Champagne Lustre',
      ritual: 'Architectural Edge Filing + Neutral Nude Base + High-Shine Glaze',
      badge: 'TIMELESS CLASSIC',
    },
    'Square__Velvet Rouge': {
      image: '/images/nails/square-rouge.jpg?v=3',
      designTitle: 'Royal Velvet Crimson Square',
      style: 'Crisp Straight Edges in Ultra-Deep Wine Red',
      ritual: 'Precision Cuticle Cleanse + Dual Red Pigment Layer + Glass Finish',
      badge: 'OPULENT SOPHISTICATION',
    },
    'Square__Pure Pearl': {
      image: '/images/nails/square-pearl.jpg?v=3',
      designTitle: 'Haute Pearl Square Minimalism',
      style: 'Architectural Square Silhouette with Opal Chrome Finish',
      ritual: 'Classic Square Edge Sculpt + Mineral Pearl Shimmer + Scratch-Proof Glaze',
      badge: 'CLEAN GIRL LUXE',
    },
    'Square__Obsidian Noir': {
      image: '/images/nails/square-noir.jpg?v=3',
      designTitle: 'Obsidian Block Square Statement',
      style: 'Sharp Straight Edges in High-Gloss Jet Black',
      ritual: 'Reinforced Structure + Deep Noir Polish + Dual Finish Gloss & Matte',
      badge: 'MONOCHROME EDGE',
    },
    'Square__Frosted Rose': {
      image: '/images/nails/square-rose.jpg?v=3',
      designTitle: 'Blush Frosted Square Chic',
      style: 'Precision Square Shape with Petal Rose Softness',
      ritual: 'Russian Filing Ritual + Rosy Neutral Pigment + Satin Topcoat',
      badge: 'EVERYDAY COUTURE',
    },
    'Square__Metallic Bronze': {
      image: '/images/nails/square-bronze.jpg?v=3',
      designTitle: 'Gilded Bronze Square Foil',
      style: 'Geometric Straight Edges with Metallic Foil Embellishments',
      ritual: 'Precision Square Base + Gold Bronze Flakes + Crystal UV Shield',
      badge: 'GOLDEN ARCHITECTURE',
    },

    // 5. OVAL COMBINATIONS (Naturally curved sides with rounded oval tips)
    'Oval__Champagne Nude': {
      image: '/images/nails/oval-champagne.jpg?v=3',
      designTitle: 'Luminous Champagne Oval Chic',
      style: 'Gentle Rounded Silhouette with Warm Golden Nude Sheen',
      ritual: 'Natural Curved Filing + Champagne Pearl Glaze + Long-Wear Seal',
      badge: 'UNDERSTATED LUXURY',
    },
    'Oval__Velvet Rouge': {
      image: '/images/nails/oval-rouge.jpg?v=3',
      designTitle: 'Bespoke Velvet Oval Crimson',
      style: 'Harmonious Natural Curvature with Deep Berry Red',
      ritual: 'Organic Nail Strengthening + Velvet Pigment Cure + Gloss Barrier',
      badge: 'EFFORTLESS GLAMOUR',
    },
    'Oval__Pure Pearl': {
      image: '/images/nails/oval-pearl.jpg?v=3',
      designTitle: 'Iridescent Mineral Oval Sheen',
      style: 'Soft Curvature with Opal Chromatic Shimmer',
      ritual: 'Cuticle Hydration + Pure Pearlized Chrome + High-Vibrance Seal',
      badge: 'ETHEREAL HARMONY',
    },
    'Oval__Obsidian Noir': {
      image: '/images/nails/oval-noir.jpg?v=3',
      designTitle: 'Sleek Obsidian Oval Mirror',
      style: 'Gentle Natural Oval in Midnight Black Lacquer',
      ritual: 'Deep Cleansing Manicure + Double Jet Noir Coat + Mirror Shine Top',
      badge: 'CONTEMPORARY CHIC',
    },
    'Oval__Frosted Rose': {
      image: '/images/nails/oval-rose.jpg?v=3',
      designTitle: 'Frosted Rose Oval Reverie',
      style: 'Soft Natural Oval with Shimmering Rose Glow',
      ritual: 'Delicate Keratin Spa + Frosted Nude Enamel + Flexible Gel Shield',
      badge: 'ROMANTIC DELICACY',
    },
    'Oval__Metallic Bronze': {
      image: '/images/nails/oval-bronze.jpg?v=3',
      designTitle: 'Molten Bronze Oval Glow',
      style: 'Natural Rounded Tips with Burnished Gold Leafing',
      ritual: 'Curved Edge Symmetry + Gold Mica Accents + Protective Resin Coat',
      badge: 'WARM OPULENCE',
    },

    // 6. SQUOVAL COMBINATIONS (Straight sides with softly rounded square corners)
    'Squoval__Champagne Nude': {
      image: '/images/nails/squoval-champagne.jpg?v=3',
      designTitle: 'Soft Balanced Champagne Squoval',
      style: 'Straight Lines with Softened Corners in Golden Nude',
      ritual: 'Precision Hybrid Filing + Golden Champagne Sheen + Strengthener Base',
      badge: 'VERSATILE BEAUTY',
    },
    'Squoval__Velvet Rouge': {
      image: '/images/nails/squoval-rouge.jpg?v=3',
      designTitle: 'Signature Velvet Rouge Squoval',
      style: 'Softened Square-Oval Silhouette in Opulent Wine',
      ritual: 'Balancing Edge Buff + High-Saturation Crimson + High-Gloss Glass Glaze',
      badge: 'CLASSIC REINVENTED',
    },
    'Squoval__Pure Pearl': {
      image: '/images/nails/squoval-pearl.jpg?v=3',
      designTitle: 'Pearlized Squoval Luminescence',
      style: 'Clean Hybrid Contour with Iridescent Opal Pigment',
      ritual: 'Russian Manicure + Pearlescent Powder Buff + Protective Gel Barrier',
      badge: 'MINERAL PURITY',
    },
    'Squoval__Obsidian Noir': {
      image: '/images/nails/squoval-noir.jpg?v=3',
      designTitle: 'Obsidian Velvet Squoval Polish',
      style: 'Balanced Softened Corners in Jet Black Mirror Finish',
      ritual: 'Precision Contour + Deep Charcoal Base + Ultra-Hard UV Gloss Shield',
      badge: 'TIMELESS DRAMA',
    },
    'Squoval__Frosted Rose': {
      image: '/images/nails/squoval-rose.jpg?v=3',
      designTitle: 'Frosted Rose Squoval Essence',
      style: 'Softly Rounded Square in Delicate Rose Sheer',
      ritual: 'Hydrating Botanical Soak + Soft Pink Shimmer + High-Gloss Armor',
      badge: 'DAILY LUXURY',
    },
    'Squoval__Metallic Bronze': {
      image: '/images/nails/squoval-bronze.jpg?v=3',
      designTitle: 'Gilded Bronze Squoval Accents',
      style: 'Balanced Hybrid Tips with Radiant Bronze Sheen',
      ritual: 'Structured Base Coat + Burnished Metallic Bronze + Diamond Topcoat',
      badge: 'METALLIC BALANCE',
    },
  };

  // Safe shape-strict fallback mapping
  const shapeFallbackMap = {
    'Almond': '/images/nails/almond-champagne.jpg?v=3',
    'Coffin': '/images/nails/coffin-champagne.jpg?v=3',
    'Stiletto': '/images/nails/stiletto-champagne.jpg?v=3',
    'Square': '/images/nails/square-champagne.jpg?v=3',
    'Oval': '/images/nails/oval-champagne.jpg?v=3',
    'Squoval': '/images/nails/squoval-champagne.jpg?v=3',
  };

  const lookupKey = `${selectedShape}__${selectedColor}`;
  const currentLook = nailCatalog[lookupKey] || {
    image: shapeFallbackMap[selectedShape] || '/images/nails/almond-champagne.jpg',
    designTitle: `${selectedColor} ${selectedShape} Art`,
    style: `${selectedShape} Silhouette with ${selectedColor} Finish`,
    ritual: 'Haute Nail Sculpting & Precision Cuticle Care',
    badge: 'BESPOKE DESIGN',
  };

  const currentColorObj = nailColors.find((c) => c.name === selectedColor) || nailColors[0];

  const handleShapeSelect = (shapeName) => {
    if (shapeName === selectedShape) return;
    setIsImageTransitioning(true);
    setSelectedShape(shapeName);
    setTimeout(() => setIsImageTransitioning(false), 240);
  };

  const handleColorSelect = (colorName) => {
    if (colorName === selectedColor) return;
    setIsImageTransitioning(true);
    setSelectedColor(colorName);
    setTimeout(() => setIsImageTransitioning(false), 240);
  };

  const handleOpenDiscoveryModal = () => {
    setIsModalOpen(true);
  };

  const handleDirectBooking = () => {
    setIsModalOpen(false);
    if (onDiscoverLook) {
      onDiscoverLook(`Nails: ${currentLook.designTitle} (${selectedShape} Shape in ${selectedColor})`);
    }
    const bookEl = document.querySelector('#book') || document.querySelector('#contact');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      {/* Intro Subtitle */}
      <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto' }}>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.85rem',
            color: '#F8F6F0',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}
        >
          NAIL ART <span className="gold-gradient-text">STUDIO</span>
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.92rem', color: '#A6A097', lineHeight: 1.6 }}>
          Explore anatomical nail profiles, curated haute lacquers, and hand-painted bespoke art before your manicure session.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '36px',
          alignItems: 'start',
        }}
      >
        {/* ===================================================================
            LEFT COLUMN: DYNAMIC NAIL PHOTO PREVIEW & CURRENT DISCOVERY PROFILE
            =================================================================== */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={13} color="#C6A15B" />
              DYNAMIC NAIL PHOTO PREVIEW
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                color: '#A6A097',
                textTransform: 'uppercase',
              }}
            >
              AUTONOMOUS STUDIO
            </span>
          </div>

          {/* Dynamic Image Display Card */}
          <div
            style={{
              position: 'relative',
              height: '420px',
              borderRadius: '3px',
              overflow: 'hidden',
              border: '1px solid rgba(198, 161, 91, 0.35)',
              backgroundColor: '#121212',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
            }}
            className="gold-border-glow"
          >
            <img
              src={currentLook.image}
              alt={`${currentLook.designTitle} - ${selectedShape} Nail in ${selectedColor}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.92) contrast(1.08)',
                transition: 'opacity 0.26s ease, transform 0.36s ease',
                opacity: isImageTransitioning ? 0.3 : 1,
                transform: isImageTransitioning ? 'scale(1.02)' : 'scale(1)',
              }}
            />

            {/* Gradient Vignette */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(6, 6, 6, 0.94) 0%, rgba(6, 6, 6, 0.28) 42%, transparent 72%)',
                pointerEvents: 'none',
              }}
            />

            {/* Top Badges: Shape (Left) & Colour (Right) */}
            <div
              style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                right: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  padding: '6px 12px',
                  background: 'rgba(10, 10, 10, 0.9)',
                  border: '1px solid #C6A15B',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  color: '#F8F6F0',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.7)',
                }}
              >
                <span style={{ color: '#C6A15B', marginRight: '5px' }}>SHAPE:</span>
                {selectedShape}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '6px 12px',
                  background: 'rgba(10, 10, 10, 0.9)',
                  border: '1px solid rgba(198, 161, 91, 0.45)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.12em',
                  color: '#EAE5D9',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.7)',
                }}
              >
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: currentColorObj.hex,
                    border: '1px solid rgba(255, 255, 255, 0.6)',
                  }}
                />
                <span style={{ fontWeight: 600 }}>{selectedColor}</span>
              </div>
            </div>

            {/* Bottom Overlay: Design Title & Style Description */}
            <div
              style={{
                position: 'absolute',
                bottom: '18px',
                left: '18px',
                right: '18px',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '3px 8px',
                  backgroundColor: 'rgba(198, 161, 91, 0.2)',
                  border: '1px solid #C6A15B',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.16em',
                  color: '#F8F6F0',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                {currentLook.badge}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  textShadow: '0 2px 10px rgba(0,0,0,0.9)',
                }}
              >
                {currentLook.designTitle}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#C6A15B',
                  fontSize: '0.78rem',
                  marginTop: '4px',
                  letterSpacing: '0.04em',
                }}
              >
                {currentLook.style}
              </div>
            </div>
          </div>

          {/* ===================================================================
              CURRENT DISCOVERY PROFILE CARD
              Dynamically displays:
              1. Selected Nail Design
              2. Selected Nail Shape
              3. Selected Nail Colour & Finish
              =================================================================== */}
          <div
            style={{
              marginTop: '18px',
              padding: '18px 20px',
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.28)',
              borderRadius: '2px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
            className="gold-border-glow"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(198, 161, 91, 0.2)',
                paddingBottom: '10px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  color: '#C6A15B',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Sparkles size={14} color="#C6A15B" />
                <span>CURRENT DISCOVERY PROFILE</span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.12em',
                  color: '#8E887E',
                  textTransform: 'uppercase',
                }}
              >
                LIVE SELECTION
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Selected Design */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    color: '#8E887E',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                  }}
                >
                  Selected Nail Design:
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#F8F6F0',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    textAlign: 'right',
                  }}
                >
                  {currentLook.designTitle}
                </span>
              </div>

              {/* Selected Shape */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    color: '#8E887E',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                  }}
                >
                  Selected Nail Shape:
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    color: '#C6A15B',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textAlign: 'right',
                  }}
                >
                  {selectedShape} Shape
                </span>
              </div>

              {/* Selected Colour & Finish */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    color: '#8E887E',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                  }}
                >
                  Selected Colour &amp; Finish:
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: currentColorObj.hex,
                      border: '1px solid rgba(255, 255, 255, 0.45)',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontFamily: 'var(--font-sans)', color: '#F8F6F0', fontSize: '0.84rem' }}>
                    {selectedColor} <span style={{ color: '#8E887E', fontSize: '0.74rem' }}>({currentColorObj.finish})</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            RIGHT COLUMN: INTERACTIVE SHAPE & COLOUR SELECTION + ACTION
            =================================================================== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
          {/* 1. SELECT NAIL SHAPE */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>1. SELECT NAIL SHAPE</span>
              <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.1em' }}>
                CHOSEN: <strong style={{ color: '#C6A15B' }}>{selectedShape}</strong>
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '10px',
              }}
            >
              {shapes.map((s) => {
                const isSelected = selectedShape === s.name;
                return (
                  <button
                    key={s.name}
                    onClick={() => handleShapeSelect(s.name)}
                    style={{
                      padding: '13px 14px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '2px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.24s ease',
                      position: 'relative',
                      boxShadow: isSelected ? '0 0 16px rgba(198, 161, 91, 0.22)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>{s.name}</span>
                      {isSelected && (
                        <div
                          style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            backgroundColor: '#C6A15B',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Check size={12} color="#0A0A0A" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: isSelected ? '#D6C2A5' : '#8E887E',
                        fontSize: '0.7rem',
                        marginTop: '4px',
                        lineHeight: 1.35,
                      }}
                    >
                      {s.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. SELECT NAIL COLOUR & FINISH */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                color: '#C6A15B',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>2. SELECT NAIL COLOUR &amp; FINISH</span>
              <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.1em' }}>
                CHOSEN: <strong style={{ color: '#C6A15B' }}>{selectedColor}</strong>
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {nailColors.map((nc) => {
                const isSelected = selectedColor === nc.name;
                return (
                  <button
                    key={nc.name}
                    onClick={() => handleColorSelect(nc.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 14px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.24s ease',
                      position: 'relative',
                      boxShadow: isSelected ? '0 0 16px rgba(198, 161, 91, 0.22)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: nc.hex,
                        border: isSelected ? '2px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.35)',
                        flexShrink: 0,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                      }}
                    >
                      {isSelected && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(0,0,0,0.25)',
                          }}
                        >
                          <Check size={12} color="#FFF" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          color: isSelected ? '#C6A15B' : '#F8F6F0',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {nc.name}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          color: isSelected ? '#D6C2A5' : '#8E887E',
                          fontSize: '0.68rem',
                          marginTop: '2px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {nc.finish}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button: Discover Your Look */}
          <button
            onClick={handleOpenDiscoveryModal}
            className="btn-gold"
            style={{
              width: '100%',
              marginTop: '4px',
              padding: '14px 20px',
              fontSize: '0.86rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
            }}
          >
            <Sparkles size={16} />
            <span>DISCOVER YOUR LOOK</span>
          </button>
        </div>
      </div>

      {/* ===================================================================
          DISCOVERY MODAL: BESPOKE NAIL ART PROFILE & DIRECT BOOKING
          When clicked, displays the customer's final chosen nail design preview
          with selected shape and colour details, plus a direct "Book Appointment" button.
          =================================================================== */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(5, 5, 5, 0.88)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'fadeIn 0.25s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#0E0E0E',
              border: '1px solid #C6A15B',
              borderRadius: '3px',
              maxWidth: '560px',
              width: '100%',
              maxHeight: '92vh',
              overflowY: 'auto',
              position: 'relative',
              padding: '30px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(198, 161, 91, 0.25)',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'transparent',
                border: 'none',
                color: '#A6A097',
                cursor: 'pointer',
                padding: '6px',
                transition: 'color 0.2s',
              }}
              aria-label="Close Modal"
            >
              <X size={22} />
            </button>

            {/* Emblem Header */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  border: '1px solid #C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A15B',
                  margin: '0 auto 12px',
                  background: 'rgba(198, 161, 91, 0.1)',
                }}
              >
                <Sparkles size={22} />
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  color: '#C6A15B',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                YOUR CURATED NAIL PROFILE
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.65rem',
                  letterSpacing: '0.06em',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                {currentLook.designTitle}
              </h3>
            </div>

            {/* High-Resolution Preview Image Frame */}
            <div
              style={{
                position: 'relative',
                height: '260px',
                borderRadius: '3px',
                overflow: 'hidden',
                border: '1px solid rgba(198, 161, 91, 0.35)',
                marginBottom: '20px',
                backgroundColor: '#121212',
              }}
            >
              <img
                src={currentLook.image}
                alt={`${currentLook.designTitle} preview`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.95)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10, 10, 10, 0.85) 0%, transparent 60%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '14px',
                  right: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    color: '#C6A15B',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  {selectedShape} Shape
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    color: '#F8F6F0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: currentColorObj.hex,
                      display: 'inline-block',
                    }}
                  />
                  {selectedColor}
                </span>
              </div>
            </div>

            {/* Selected Spec Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '10px',
                padding: '14px 16px',
                backgroundColor: '#141414',
                border: '1px solid rgba(198, 161, 91, 0.2)',
                borderRadius: '2px',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#8E887E', textTransform: 'uppercase' }}>
                  Shape Contour:
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: '#F8F6F0', fontWeight: 600 }}>
                  {selectedShape} &bull; {shapes.find((s) => s.name === selectedShape)?.profile}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#8E887E', textTransform: 'uppercase' }}>
                  Colour &amp; Lacquer:
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: '#C6A15B', fontWeight: 600 }}>
                  {selectedColor} ({currentColorObj.finish})
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#8E887E', textTransform: 'uppercase' }}>
                  Salon Ritual:
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.76rem', color: '#D6C2A5', textAlign: 'right', maxWidth: '65%' }}>
                  {currentLook.ritual}
                </span>
              </div>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                color: '#A6A097',
                fontSize: '0.82rem',
                lineHeight: 1.55,
                textAlign: 'center',
                marginBottom: '22px',
              }}
            >
              Every custom nail look is sculpted by our master nail artisans at ROOTS STUDIEOZ in Phaltan using premium hygienic instruments and clinical cuticle preparation.
            </p>

            {/* Direct Booking & Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={handleDirectBooking}
                className="btn-gold"
                style={{
                  width: '100%',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '0.88rem',
                }}
              >
                <Calendar size={18} />
                <span>BOOK APPOINTMENT FOR THIS LOOK</span>
              </button>

              <button
                onClick={() => setIsModalOpen(false)}
                className="btn-outline-gold"
                style={{
                  width: '100%',
                  padding: '11px',
                  fontSize: '0.82rem',
                }}
              >
                <span>CONTINUE EXPLORING DESIGNS</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
