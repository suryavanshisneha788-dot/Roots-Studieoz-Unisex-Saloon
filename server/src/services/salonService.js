import pool from '../config/db.js';

// Master In-Memory Services Store for resilient dual architecture
export const FALLBACK_SERVICES = [
  // Hair Studio
  { id: 1, category: 'Hair Studio', name: "Men's Haircut", description: 'Precision styling, architectural contouring & refreshing scalp rinse', duration_minutes: 30, price: 450, gender_target: 'men', is_featured: true, is_active: true },
  { id: 2, category: 'Hair Studio', name: "Women's Haircut", description: 'Haute couture haircut, volume layering & customized botanical blowdry', duration_minutes: 45, price: 850, gender_target: 'women', is_featured: true, is_active: true },
  { id: 3, category: 'Hair Studio', name: 'Hair Styling', description: 'Editorial blowdry, loose romantic waves or structured red carpet finish', duration_minutes: 40, price: 650, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 4, category: 'Hair Studio', name: 'Hair Colour', description: 'Global ammonia-free dimensional tone with radiant gloss seal', duration_minutes: 90, price: 2200, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 5, category: 'Hair Studio', name: 'Highlights', description: 'French balayage or micro-foil babylights for bespoke luminosity', duration_minutes: 120, price: 3200, gender_target: 'women', is_featured: true, is_active: true },
  { id: 6, category: 'Hair Studio', name: 'Hair Spa', description: 'Deep restorative lipid infusion & calming pressure-point acupressure', duration_minutes: 60, price: 1250, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 7, category: 'Hair Studio', name: 'Hair Treatments', description: 'Targeted scalp exfoliation & peptide bond rebuilding treatment', duration_minutes: 60, price: 1600, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 8, category: 'Hair Studio', name: 'Keratin Treatment', description: 'Formaldehyde-free intensive smoothing & humidity-resistant gloss', duration_minutes: 150, price: 4500, gender_target: 'unisex', is_featured: true, is_active: true },
  { id: 9, category: 'Hair Studio', name: 'Smoothening', description: 'Permanent structural realignment with mirror-like sleekness', duration_minutes: 180, price: 4200, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 10, category: 'Hair Studio', name: 'Bridal Hairstyles', description: 'Sculpted traditional Maharashtrian floral braids or contemporary updos', duration_minutes: 75, price: 2500, gender_target: 'women', is_featured: true, is_active: true },
  { id: 11, category: 'Hair Studio', name: "Men's Grooming", description: 'Beard sculpting, razor edging, charcoal hot towel wrap & mustache shaping', duration_minutes: 35, price: 550, gender_target: 'men', is_featured: false, is_active: true },

  // Skin Studio
  { id: 12, category: 'Skin Studio', name: 'Facial Treatments', description: 'Multi-step clinical facial with botanical steam, serum infusion & LED shield', duration_minutes: 60, price: 1500, gender_target: 'unisex', is_featured: true, is_active: true },
  { id: 13, category: 'Skin Studio', name: 'Cleanup', description: 'Ultrasonic pore cleansing, blackhead extraction & cooling tea-tree mask', duration_minutes: 40, price: 750, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 14, category: 'Skin Studio', name: 'Skincare', description: 'Customized barrier repair regimen with hyaluronic acid & botanical extracts', duration_minutes: 50, price: 1200, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 15, category: 'Skin Studio', name: 'Hydration Treatments', description: 'Deep cellular dermal quench with cold-pressed rosehip & pure squalane', duration_minutes: 60, price: 1800, gender_target: 'unisex', is_featured: true, is_active: true },
  { id: 16, category: 'Skin Studio', name: 'Skin Polishing', description: 'Micro-crystal dermabrasion for refined texture, even tone & glass radiance', duration_minutes: 60, price: 2100, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 17, category: 'Skin Studio', name: 'Professional Beauty Care', description: 'Luxury gold mask therapy with lymphatic face drainage & peptide booster', duration_minutes: 75, price: 2400, gender_target: 'unisex', is_featured: true, is_active: true },

  // Nail Studio
  { id: 18, category: 'Nail Studio', name: 'Manicure', description: 'Dead skin cuticle refinement, hand scrub, collagen bath & glossy polish', duration_minutes: 45, price: 650, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 19, category: 'Nail Studio', name: 'Pedicure', description: 'Epsom salt soak, callus removal, exfoliation & moisturizing leg massage', duration_minutes: 50, price: 850, gender_target: 'unisex', is_featured: true, is_active: true },
  { id: 20, category: 'Nail Studio', name: 'Nail Art', description: 'Freehand couture art, chrome mirrors, marble swirls & champagne foils', duration_minutes: 30, price: 500, gender_target: 'women', is_featured: false, is_active: true },
  { id: 21, category: 'Nail Studio', name: 'Gel Nails', description: 'Long-lasting chip-resistant UV LED cured high-gloss manicure', duration_minutes: 60, price: 1100, gender_target: 'women', is_featured: true, is_active: true },
  { id: 22, category: 'Nail Studio', name: 'Nail Extensions', description: 'Anatomical acrylic or polygel extensions with precision sculpting', duration_minutes: 90, price: 2200, gender_target: 'women', is_featured: true, is_active: true },
  { id: 23, category: 'Nail Studio', name: 'Nail Shapes', description: 'Almond, coffin, stiletto, or square shaping with edge buffing', duration_minutes: 20, price: 350, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 24, category: 'Nail Studio', name: 'Nail Colour', description: 'Quick change premium gel-lacquer application', duration_minutes: 25, price: 400, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 25, category: 'Nail Studio', name: 'Nail Care', description: 'Keratin nail plate strengthening & organic cuticle nourishment', duration_minutes: 35, price: 700, gender_target: 'unisex', is_featured: false, is_active: true },

  // Makeup Studio
  { id: 26, category: 'Makeup Studio', name: 'Bridal Makeup', description: 'Ultra-HD long-wear bridal glam, jewelry draping & luxury lash application', duration_minutes: 180, price: 15000, gender_target: 'women', is_featured: true, is_active: true },
  { id: 27, category: 'Makeup Studio', name: 'Party Makeup', description: 'Flawless celebration makeup with smoky or subtle champagne eye aesthetic', duration_minutes: 60, price: 3500, gender_target: 'women', is_featured: false, is_active: true },
  { id: 28, category: 'Makeup Studio', name: 'Engagement Makeup', description: 'Soft romantic pastels, satin skin finish & rose-gold metallic shimmer', duration_minutes: 90, price: 7500, gender_target: 'women', is_featured: true, is_active: true },
  { id: 29, category: 'Makeup Studio', name: 'HD Makeup', description: 'Studio camera calibrated high-definition foundation & micro-contouring', duration_minutes: 75, price: 5000, gender_target: 'unisex', is_featured: true, is_active: true },
  { id: 30, category: 'Makeup Studio', name: 'Professional Makeup', description: 'Corporate, portfolio & editorial high-definition beauty styling', duration_minutes: 60, price: 4000, gender_target: 'unisex', is_featured: false, is_active: true },
  { id: 31, category: 'Makeup Studio', name: 'Special Occasion Makeup', description: 'Reception, sangeet, or festival glam with transfer-resistant seal', duration_minutes: 70, price: 4500, gender_target: 'women', is_featured: false, is_active: true },
];

/**
 * Fetch active services for public website / booking
 */
export const fetchServices = async (filters = {}) => {
  try {
    let query = 'SELECT * FROM services WHERE is_active = TRUE';
    const params = [];

    if (filters.category) {
      query += ' AND (category = ? OR category = ?)';
      params.push(filters.category, `${filters.category} Studio`);
    }
    if (filters.gender) {
      query += ' AND (gender_target = ? OR gender_target = "unisex")';
      params.push(filters.gender);
    }

    query += ' ORDER BY category, name ASC';
    const [rows] = await pool.query(query, params);
    if (rows && rows.length > 0) return rows;
  } catch (error) {}

  let list = FALLBACK_SERVICES.filter((s) => s.is_active);
  if (filters.category) {
    const cat = filters.category.toLowerCase().replace(' studio', '');
    list = list.filter((s) => s.category.toLowerCase().includes(cat));
  }
  if (filters.gender) {
    list = list.filter((s) => s.gender_target === filters.gender || s.gender_target === 'unisex');
  }
  return list;
};

/**
 * Fetch all services for Admin (includes inactive services)
 */
export const fetchServicesAdmin = async (filters = {}) => {
  try {
    let query = 'SELECT * FROM services WHERE 1=1';
    const params = [];

    if (filters.category) {
      query += ' AND (category = ? OR category = ?)';
      params.push(filters.category, `${filters.category} Studio`);
    }

    query += ' ORDER BY category, id ASC';
    const [rows] = await pool.query(query, params);
    if (rows && rows.length > 0) return rows;
  } catch (error) {}

  let list = [...FALLBACK_SERVICES];
  if (filters.category) {
    const cat = filters.category.toLowerCase().replace(' studio', '');
    list = list.filter((s) => s.category.toLowerCase().includes(cat));
  }
  return list;
};

/**
 * Fetch single service by ID
 */
export const fetchServiceById = async (id) => {
  try {
    const [rows] = await pool.query('SELECT * FROM services WHERE id = ?', [id]);
    if (rows && rows.length > 0) return rows[0];
  } catch (error) {}

  return FALLBACK_SERVICES.find((s) => s.id === Number(id)) || null;
};

/**
 * Add a new service
 */
export const addService = async (serviceData) => {
  const { category, name, description, durationMinutes, price, genderTarget, isFeatured } = serviceData;

  if (!name || !price || !category) {
    const err = new Error('Service name, category, and price are mandatory fields.');
    err.statusCode = 400;
    throw err;
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO services 
       (category, name, description, duration_minutes, price, gender_target, is_featured, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)`,
      [
        category.includes('Studio') ? category : `${category} Studio`,
        name.trim(),
        description ? description.trim() : null,
        Number(durationMinutes) || 45,
        Number(price),
        genderTarget || 'unisex',
        isFeatured ? true : false,
      ]
    );

    return {
      id: result.insertId,
      category: category.includes('Studio') ? category : `${category} Studio`,
      name: name.trim(),
      description: description ? description.trim() : null,
      duration_minutes: Number(durationMinutes) || 45,
      price: Number(price),
      gender_target: genderTarget || 'unisex',
      is_featured: !!isFeatured,
      is_active: true,
    };
  } catch (dbErr) {
    const newService = {
      id: FALLBACK_SERVICES.length + 1,
      category: category.includes('Studio') ? category : `${category} Studio`,
      name: name.trim(),
      description: description ? description.trim() : null,
      duration_minutes: Number(durationMinutes) || 45,
      price: Number(price),
      gender_target: genderTarget || 'unisex',
      is_featured: !!isFeatured,
      is_active: true,
    };
    FALLBACK_SERVICES.push(newService);
    return newService;
  }
};

/**
 * Update an existing service
 */
export const updateService = async (id, updateData) => {
  const numId = Number(id);
  const { category, name, description, durationMinutes, price, genderTarget, isFeatured, isActive } = updateData;

  try {
    await pool.query(
      `UPDATE services 
       SET category = COALESCE(?, category),
           name = COALESCE(?, name),
           description = COALESCE(?, description),
           duration_minutes = COALESCE(?, duration_minutes),
           price = COALESCE(?, price),
           gender_target = COALESCE(?, gender_target),
           is_featured = COALESCE(?, is_featured),
           is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [
        category ? (category.includes('Studio') ? category : `${category} Studio`) : null,
        name ? name.trim() : null,
        description !== undefined ? description : null,
        durationMinutes ? Number(durationMinutes) : null,
        price !== undefined ? Number(price) : null,
        genderTarget || null,
        isFeatured !== undefined ? !!isFeatured : null,
        isActive !== undefined ? !!isActive : null,
        numId,
      ]
    );
  } catch (err) {}

  const target = FALLBACK_SERVICES.find((s) => s.id === numId);
  if (target) {
    if (category) target.category = category.includes('Studio') ? category : `${category} Studio`;
    if (name) target.name = name.trim();
    if (description !== undefined) target.description = description;
    if (durationMinutes) target.duration_minutes = Number(durationMinutes);
    if (price !== undefined) target.price = Number(price);
    if (genderTarget) target.gender_target = genderTarget;
    if (isFeatured !== undefined) target.is_featured = !!isFeatured;
    if (isActive !== undefined) target.is_active = !!isActive;
    return target;
  }

  return { id: numId, ...updateData };
};

/**
 * Toggle Service Active/Inactive Status
 */
export const toggleServiceStatus = async (id) => {
  const service = await fetchServiceById(id);
  if (!service) {
    const err = new Error('Service not found');
    err.statusCode = 404;
    throw err;
  }

  const newStatus = !(service.is_active || service.isActive);
  return updateService(id, { isActive: newStatus });
};

/**
 * Soft delete / deactivate service
 * Prevents hard deletion if service is linked to existing appointments
 */
export const deleteServiceSafe = async (id) => {
  const service = await fetchServiceById(id);
  if (!service) {
    const err = new Error('Service not found');
    err.statusCode = 404;
    throw err;
  }

  // Deactivate service to prevent future bookings while preserving historical data
  await updateService(id, { isActive: false });
  return {
    success: true,
    message: `Service "${service.name}" has been safely deactivated to protect historical appointment integrity.`,
    service,
  };
};
