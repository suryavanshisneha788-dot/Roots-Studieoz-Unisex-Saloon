/**
 * ROOTS STUDIOS - GALLERY & PORTFOLIO DATA
 * Location: Phaltan, Maharashtra, India
 * 
 * 6 Categories:
 * 1. Hair Transformation Gallery
 * 2. Skin Beauty Gallery
 * 3. Nail Art Gallery
 * 4. Makeup Portfolio
 * 5. Salon Interior Gallery
 * 6. Bridal Collection
 */

export const galleryCategories = [
  { id: 'all', label: 'All Works' },
  { id: 'hair', label: 'Hair Transformation' },
  { id: 'skin', label: 'Skin Beauty' },
  { id: 'nails', label: 'Nail Art' },
  { id: 'makeup', label: 'Makeup Portfolio' },
  { id: 'interior', label: 'Salon Interior' },
  { id: 'bridal', label: 'Bridal Collection' },
];

export const galleryItems = [
  // 1. Hair Transformation
  {
    id: 1,
    category: 'hair',
    categoryName: 'Hair Transformation',
    title: 'Dimensional Honey Balayage',
    subtitle: 'Hand-painted sun-kissed tones & soft botanical gloss',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 2,
    category: 'hair',
    categoryName: 'Hair Transformation',
    title: 'Precision Layered Silhouette',
    subtitle: 'Architectural unisex haircutting honoring natural flow',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },
  {
    id: 3,
    category: 'hair',
    categoryName: 'Hair Transformation',
    title: "Men's Sculpted Fade & Texture",
    subtitle: 'Razor perimeter detailing and custom crown shaping',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },

  // 2. Skin Beauty
  {
    id: 4,
    category: 'skin',
    categoryName: 'Skin Beauty',
    title: 'Hydra-Radiance Facial Esthetics',
    subtitle: 'Cellular moisture replenishment and enzymatic clarity',
    image: '/images/hydra-radiance.jpg',
    aspect: 'square',
  },
  {
    id: 5,
    category: 'skin',
    categoryName: 'Skin Beauty',
    title: 'Botanical Barrier Restoration',
    subtitle: 'Calming plant lipid infusions for delicate skin profiles',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 6,
    category: 'skin',
    categoryName: 'Skin Beauty',
    title: 'Luminous Glow Polishing',
    subtitle: 'Surface texture renewal and pre-event radiance treatment',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },

  // 3. Nail Art
  {
    id: 7,
    category: 'nails',
    categoryName: 'Nail Art',
    title: 'Haute Champagne Chrome Glaze',
    subtitle: 'Pearlized metallic mirror finish on structured gel',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 8,
    category: 'nails',
    categoryName: 'Nail Art',
    title: 'Gilded Leaf & French Contour',
    subtitle: 'Hand-applied gold leaf with minimalist edge work',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },
  {
    id: 9,
    category: 'nails',
    categoryName: 'Nail Art',
    title: 'Velvet Rouge Sculpted Almond',
    subtitle: 'High-gloss chip-resistant gel overlay with flawless cuticle care',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },

  // 4. Makeup Portfolio
  {
    id: 10,
    category: 'makeup',
    categoryName: 'Makeup Portfolio',
    title: 'Evening Chandelier Glamour',
    subtitle: 'Smoky bronze eye sculpting and illuminated satin skin',
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },
  {
    id: 11,
    category: 'makeup',
    categoryName: 'Makeup Portfolio',
    title: 'High-Definition Editorial Complexion',
    subtitle: 'Micro-fine pigment application providing breathable finish',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 12,
    category: 'makeup',
    categoryName: 'Makeup Portfolio',
    title: 'Romantic Rose & Soft Satin Lips',
    subtitle: 'Day-to-evening milestone celebration artistry',
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },

  // 5. Salon Interior
  {
    id: 13,
    category: 'interior',
    categoryName: 'Salon Interior',
    title: 'Haute Coiffure Flagship Sanctuary',
    subtitle: 'Ergonomic styling chairs and champagne acoustic warmth',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 14,
    category: 'interior',
    categoryName: 'Salon Interior',
    title: 'Private Aesthetic Treatment Suite',
    subtitle: 'Peaceful, secluded environment for dedicated skincare rituals',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },
  {
    id: 15,
    category: 'interior',
    categoryName: 'Salon Interior',
    title: 'Wash Bar & Acoustic Hair Spa',
    subtitle: 'Reclining basins designed for total neck comfort and quiet escape',
    image: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },

  // 6. Bridal Collection
  {
    id: 16,
    category: 'bridal',
    categoryName: 'Bridal Collection',
    title: 'Royal Maharashtrian Bridal Splendor',
    subtitle: 'Traditional nath & jewelry positioning with modern HD glow',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },
  {
    id: 17,
    category: 'bridal',
    categoryName: 'Bridal Collection',
    title: 'Couture Bridal Coiffure & Veil Artistry',
    subtitle: 'Elaborate floral braids and all-day humidity-proof setting',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall',
  },
  {
    id: 18,
    category: 'bridal',
    categoryName: 'Bridal Collection',
    title: 'Reception Soirée Bridal Radiance',
    subtitle: 'Glamorous twilight transformation for evening celebrations',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
  },
];
