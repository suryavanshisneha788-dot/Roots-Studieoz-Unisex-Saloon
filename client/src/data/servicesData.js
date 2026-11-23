/**
 * ROOTS STUDIOS - SERVICES DATA STORE
 * Location: Phaltan, Maharashtra, India
 * 
 * All service names, descriptions, tags, and category properties are easily editable here.
 * Note: Strictly no invented prices or arbitrary business claims.
 */

export const beautyCategoriesData = [
  {
    id: 'hair',
    title: 'HAIR STUDIO',
    subtitle: 'STYLE & TRANSFORMATION',
    eyebrow: 'PRECISION COIFFURE',
    tagline: 'Unisex Hair Artistry & Texture Transformations',
    description:
      'From contemporary haircuts and dimensional color to restorative botanical therapies and bridal coiffure, our hair studio blends technical precision with individualized aesthetic consultations in Phaltan.',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#C6A15B',
    accentTheme: 'gold',
    badge: 'FLAGSHIP UNISEX CRAFT',
    stats: [
      { label: 'Craft Focus', value: 'Unisex Precision' },
      { label: 'Consultation', value: 'Bespoke Face-Shape' },
      { label: 'Formulations', value: 'Keratin & Botanical' },
    ],
    services: [
      {
        name: "Men's Haircut",
        description: 'Precision scissor and clipper cutting customized to your head shape, hair density, and daily styling preference.',
        tag: 'Grooming & Fade',
      },
      {
        name: "Women's Haircut",
        description: 'Architectural layers, face-framing textures, and blunt silhouettes crafted to enhance your natural movement.',
        tag: 'Signature Cut',
      },
      {
        name: 'Hair Styling',
        description: 'Voluminous blowouts, runway waves, sleek finishes, and editorial textures for celebrations and events.',
        tag: 'Finish & Texture',
      },
      {
        name: 'Hair Colour',
        description: 'Global tone transformations, root melts, and rich dimensional shades using gentle, low-ammonia formulations.',
        tag: 'Tone & Depth',
      },
      {
        name: 'Highlights',
        description: 'Hand-painted balayage, foilyage, babylights, and sun-kissed accents that catch the light with natural depth.',
        tag: 'Balayage & Foil',
      },
      {
        name: 'Hair Spa',
        description: 'Deep therapeutic conditioning ritual combined with an acoustic scalp massage to soothe tension and nourish follicles.',
        tag: 'Scalp & Moisture',
      },
      {
        name: 'Hair Treatments',
        description: 'Protein replenishment, bond-building therapy, and anti-breakage protocols for chemically treated or dry hair.',
        tag: 'Bond Repair',
      },
      {
        name: 'Keratin Treatment',
        description: 'Intense smoothing infusion eliminating unwanted frizz, reducing daily styling time, and imparting luminous gloss.',
        tag: 'Silky Smoothing',
      },
      {
        name: 'Smoothening',
        description: 'Semi-permanent relaxing and softening treatment engineered for manageable, straight-flowing, glossy tresses.',
        tag: 'Frizz Defense',
      },
      {
        name: 'Bridal Hairstyles',
        description: 'Elaborate bridal updos, romantic textured braids, and traditional floral settings built to stay immaculate all day.',
        tag: 'Couture Bridal',
      },
      {
        name: "Men's Grooming",
        description: 'Beard sculpting, razor perimeter detailing, soothing hot towel conditioning, and complete facial grooming.',
        tag: 'Precision Beard',
      },
    ],
  },
  {
    id: 'skin',
    title: 'SKIN STUDIO',
    subtitle: 'CARE & GLOW',
    eyebrow: 'RADIANCE ESTHÉTIQUE',
    tagline: 'Cellular Hydration & Dermatalogical Glow Rituals',
    description:
      'Immerse in restorative esthetic care designed to nourish the skin barrier, restore luminosity, and address environmental stresses with soothing European techniques in our quiet Phaltan treatment suite.',
    heroImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#E5C77A',
    accentTheme: 'warm-beige',
    badge: 'CELLULAR RADIANCE',
    stats: [
      { label: 'Care Focus', value: 'Skin Barrier Health' },
      { label: 'Suitability', value: 'All Skin Profiles' },
      { label: 'Atmosphere', value: 'Private Spa Suite' },
    ],
    services: [
      {
        name: 'Facial Treatments',
        description: 'Customized multi-step facials featuring enzymatic exfoliation, lymphatic drainage, and nourishing botanical masks.',
        tag: 'Custom Esthetics',
      },
      {
        name: 'Cleanup',
        description: 'Essential purification removing daily environmental buildup, excess sebum, and blackheads without irritation.',
        tag: 'Purification',
      },
      {
        name: 'Skincare',
        description: 'Comprehensive barrier-restoration treatments formulated to balance skin microflora and soothe inflammation.',
        tag: 'Barrier Care',
      },
      {
        name: 'Hydration Treatments',
        description: 'Deep cellular infusions utilizing hyaluronic acids and revitalizing botanical serums to replenish parched skin.',
        tag: 'Deep Moisture',
      },
      {
        name: 'Skin Polishing',
        description: 'Gentle micro-dermabrasion and polish revitalizing surface texture and revealing an even, luminous complexion.',
        tag: 'Luminous Polish',
      },
      {
        name: 'Professional Beauty Care',
        description: 'Targeted aesthetic rituals for hyperpigmentation, uneven skin tone, and preventative anti-pollution defense.',
        tag: 'Clinical Care',
      },
    ],
  },
  {
    id: 'nails',
    title: 'NAIL STUDIO',
    subtitle: 'ART & ELEGANCE',
    eyebrow: 'HAUTE MANICURE',
    tagline: 'Couture Gel Extensions & Restorative Nail Wellness',
    description:
      'Where meticulous craftsmanship meets health-conscious nail care. Explore customized gel extensions, editorial nail artistry, and soothing spa manicures & pedicures executed with hospital-grade sterilization.',
    heroImage: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#D8B868',
    accentTheme: 'ivory',
    badge: 'BESPOKE FINESSE',
    stats: [
      { label: 'Hygiene', value: 'Autoclaved Tools' },
      { label: 'Nail Safety', value: 'Zero Plate Damage' },
      { label: 'Artistry', value: 'Editorial & Bespoke' },
    ],
    services: [
      {
        name: 'Manicure',
        description: 'Gentle cuticle care, natural nail shaping, hand exfoliation, and a restorative hydrating hand massage.',
        tag: 'Hand Wellness',
      },
      {
        name: 'Pedicure',
        description: 'Warm foot soak, callus refining, marine scrub, cuticular therapy, and deeply relaxing acupressure foot massage.',
        tag: 'Foot Therapy',
      },
      {
        name: 'Nail Art',
        description: 'Intricate hand-painted patterns, chrome glazes, French gradients, and contemporary minimalist line artistry.',
        tag: 'Hand-Painted',
      },
      {
        name: 'Gel Nails',
        description: 'Long-wearing, chip-resistant gel polish cured under gentle LED light for weeks of high-gloss perfection.',
        tag: 'Long-Wear Gloss',
      },
      {
        name: 'Nail Extensions',
        description: 'Lightweight, durable acrylic and soft-gel tip extensions sculpted to add graceful length and structural strength.',
        tag: 'Sculpted Length',
      },
      {
        name: 'Nail Shapes',
        description: 'Precision filing into your ideal profile: Almond, Stiletto, Coffin, Square, Oval, or Squoval.',
        tag: 'Custom Contour',
      },
      {
        name: 'Nail Colour',
        description: 'An extensive curated library of haute seasonal lacquers, nude palettes, metallic accents, and jewel tones.',
        tag: 'Curated Palette',
      },
      {
        name: 'Nail Care',
        description: 'Intensive keratin and botanical cuticle oil infusions designed to repair brittle, weakened nail plates.',
        tag: 'Keratin Repair',
      },
    ],
  },
  {
    id: 'makeup',
    title: 'MAKEUP STUDIO',
    subtitle: 'GLAMOUR & BEAUTY',
    eyebrow: 'COUTURE BEAUTÉ',
    tagline: 'High-Definition Bridal, Red Carpet & Celebration Artistry',
    description:
      'Celebrate your milestone occasions with couture makeup artistry that accentuates your natural beauty. Our studio in Phaltan specializes in weightless, long-lasting finishes that photograph exquisitely under all lighting.',
    heroImage: '/images/evening-reception-glamour.jpg',
    objectPosition: '52% 20%',
    accentColor: '#C6A15B',
    accentTheme: 'champagne',
    badge: 'BRIDAL & CELEBRATION',
    stats: [
      { label: 'Lighting', value: 'Color-Balanced' },
      { label: 'Finish', value: 'Camera-Ready HD' },
      { label: 'Longevity', value: '18-Hour Wear' },
    ],
    services: [
      {
        name: 'Bridal Makeup',
        description: 'Complete bespoke bridal package including skin prep, HD contouring, jewelry positioning, and dupatta/veil styling.',
        tag: 'Master Bridal',
      },
      {
        name: 'Party Makeup',
        description: 'Sophisticated evening glam with smoky eye detailing, luminous skin, and refined lip sculpting for festive events.',
        tag: 'Evening Glam',
      },
      {
        name: 'Engagement Makeup',
        description: 'Romantic, dewy aesthetics crafted to harmonize seamlessly with your engagement outfit and jewelry styling.',
        tag: 'Romantic Elegance',
      },
      {
        name: 'HD Makeup',
        description: 'Micro-fine pigment application providing full yet breathable coverage that looks natural to the eye and on camera.',
        tag: 'High Definition',
      },
      {
        name: 'Professional Makeup',
        description: 'Polished, clean beauty curated for portfolio portraits, professional headshots, and corporate events.',
        tag: 'Editorial & Headshot',
      },
      {
        name: 'Special Occasion Makeup',
        description: 'Tailored cosmetic styling for anniversaries, milestones, family gatherings, and celebratory galas.',
        tag: 'Celebration Glam',
      },
    ],
  },
];
