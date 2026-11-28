import pool from '../config/db.js';
import { logger } from '../utils/logger.js';

// Studio Specialists Roster (Authentic salon discipline roles)
export const STUDIO_SPECIALISTS = [
  { id: 1, name: 'Senior Hair Stylist', category: 'hair', title: 'Haute Coiffure & Texture Specialist', experienceFocus: 'Precision unisex cuts, balayage & smoothing' },
  { id: 2, name: 'Master Hair Artist', category: 'hair', title: 'Senior Chemical & Color Specialist', experienceFocus: 'Complex dimensional color, blonde toning & hair repair' },
  { id: 3, name: 'Lead Skin Esthetician', category: 'skin', title: 'Clinical Esthetics & Radiance Specialist', experienceFocus: 'Cellular hydration, enzymatic peels & barrier restoration' },
  { id: 4, name: 'Senior Facial Therapist', category: 'skin', title: 'Deep Pore & Purification Specialist', experienceFocus: 'Lymphatic drainage, extraction hygiene & clarifying' },
  { id: 5, name: 'Haute Nail Specialist', category: 'nails', title: 'Sculpted Gel & Extension Artist', experienceFocus: 'Anatomical extensions, structured gels & plate wellness' },
  { id: 6, name: 'Couture Nail Artist', category: 'nails', title: 'Hand-Painted Nail Art Specialist', experienceFocus: 'Minimalist chrome, gold foil & bespoke freehand art' },
  { id: 7, name: 'Master Bridal & HD Artist', category: 'makeup', title: 'Lead Bridal & Red Carpet Artist', experienceFocus: 'Long-wear HD bridal glam & individualized symmetry contouring' },
  { id: 8, name: 'Celebration Makeup Artist', category: 'makeup', title: 'Evening & Editorial Glam Specialist', experienceFocus: 'Smoky reception looks & photography-calibrated finishes' },
  { id: 9, name: 'First Available Specialist', category: 'all', title: 'Studio Team Assignment', experienceFocus: 'Assigned to the first available senior artist at ROOTS STUDIEOZ' },
];

// Configured Business Hours: 10:00 AM to 08:00 PM (Hourly booking slots)
export const BUSINESS_HOUR_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];

// Helper to calculate date string YYYY-MM-DD relative to today
const getRelativeDateStr = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

// Synchronized in-memory store for development/offline fallback
export const fallbackAppointments = [
  {
    id: 1,
    bookingReference: 'RS-2026-0814',
    customerName: 'Pooja Deshmukh',
    customerPhone: '9822334455',
    customerEmail: 'pooja@gmail.com',
    category: 'Hair Studio',
    serviceName: 'Keratin Treatment',
    stylistId: 1,
    stylistName: 'Senior Hair Stylist',
    appointmentDate: getRelativeDateStr(0), // Today
    appointmentTime: '11:00 AM',
    specialRequests: 'Allergic to harsh odors. Please use organic smoothing blend.',
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'upi',
    transactionReference: 'TXN-RS-KT-9011',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 2,
    bookingReference: 'RS-2026-0815',
    customerName: 'Rahul Shinde',
    customerPhone: '9876543211',
    customerEmail: 'rahul@gmail.com',
    category: 'Skin Studio',
    serviceName: 'Facial Treatments',
    stylistId: 3,
    stylistName: 'Lead Skin Esthetician',
    appointmentDate: getRelativeDateStr(0), // Today
    appointmentTime: '03:00 PM',
    specialRequests: 'Prefers gentle steam and extraction hygiene.',
    status: 'confirmed',
    paymentStatus: 'pay_at_studio',
    paymentMethod: 'cash',
    transactionReference: 'TXN-CASH-FT-9012',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 3,
    bookingReference: 'RS-2026-0816',
    customerName: 'Snehal Kadam',
    customerPhone: '9890123456',
    customerEmail: 'snehal@gmail.com',
    category: 'Makeup Studio',
    serviceName: 'Bridal Makeup',
    stylistId: 7,
    stylistName: 'Master Bridal & HD Artist',
    appointmentDate: getRelativeDateStr(1), // Tomorrow
    appointmentTime: '02:00 PM',
    specialRequests: 'Traditional Nauvari jewelry draping and HD waterproof foundation.',
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'upi',
    transactionReference: 'TXN-RS-BM-9013',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 4,
    bookingReference: 'RS-2026-0817',
    customerName: 'Ananya Joshi',
    customerPhone: '9823456789',
    customerEmail: 'ananya@gmail.com',
    category: 'Nail Studio',
    serviceName: 'Nail Extensions',
    stylistId: 5,
    stylistName: 'Haute Nail Specialist',
    appointmentDate: getRelativeDateStr(2), // 2 days later
    appointmentTime: '12:00 PM',
    specialRequests: 'Almond sculpted extensions with champagne gold micro-foil tips.',
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'debit_card',
    transactionReference: 'TXN-RS-NE-9014',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 5,
    bookingReference: 'RS-2026-0810',
    customerName: 'Amit Patil',
    customerPhone: '9850123456',
    customerEmail: 'amit@gmail.com',
    category: 'Hair Studio',
    serviceName: "Men's Haircut",
    stylistId: 1,
    stylistName: 'Senior Hair Stylist',
    appointmentDate: getRelativeDateStr(-2), // 2 days ago
    appointmentTime: '11:00 AM',
    specialRequests: 'Low skin taper fade with textured crop on top.',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'upi',
    transactionReference: 'TXN-RS-MH-9005',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 6,
    bookingReference: 'RS-2026-0808',
    customerName: 'Priya Jadhav',
    customerPhone: '9860234567',
    customerEmail: 'priya@gmail.com',
    category: 'Skin Studio',
    serviceName: 'Hydration Treatments',
    stylistId: 3,
    stylistName: 'Lead Skin Esthetician',
    appointmentDate: getRelativeDateStr(-3), // 3 days ago
    appointmentTime: '04:00 PM',
    specialRequests: 'Squalane boost and cold globes massage.',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'credit_card',
    transactionReference: 'TXN-RS-HT-9003',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 7,
    bookingReference: 'RS-2026-0805',
    customerName: 'Vikram Mane',
    customerPhone: '9871234560',
    customerEmail: 'vikram@gmail.com',
    category: 'Hair Studio',
    serviceName: 'Highlights',
    stylistId: 2,
    stylistName: 'Master Hair Artist',
    appointmentDate: getRelativeDateStr(-4), // 4 days ago
    appointmentTime: '01:00 PM',
    specialRequests: 'Client called to reschedule due to emergency travel.',
    status: 'cancelled',
    paymentStatus: 'unpaid',
    paymentMethod: 'none',
    transactionReference: null,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

/**
 * Fetch specialists filtered by salon category
 */
export const fetchStylists = async (category) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM stylists WHERE is_available = TRUE ${category && category !== 'all' ? 'AND (category = ? OR category = "all")' : ''} ORDER BY id ASC`,
      category && category !== 'all' ? [category] : []
    );
    if (rows && rows.length > 0) return rows;
  } catch (error) {
    // Fall through to default specialists roster
  }

  if (category && category !== 'all') {
    return STUDIO_SPECIALISTS.filter((s) => s.category === category || s.category === 'all');
  }
  return STUDIO_SPECIALISTS;
};

/**
 * Check slot availability for a given date and stylist (Prevents double booking)
 */
export const fetchAvailability = async (date, stylistId) => {
  if (!date) {
    const err = new Error('Appointment date is required to check availability');
    err.statusCode = 400;
    throw err;
  }

  let bookedTimes = [];

  try {
    const [rows] = await pool.query(
      `SELECT appointment_time FROM appointments 
       WHERE appointment_date = ? 
       AND (stylist_id = ? OR ? IS NULL)
       AND status != 'cancelled'`,
      [date, stylistId || null, stylistId || null]
    );
    bookedTimes = rows.map((r) => r.appointment_time);
  } catch (error) {
    // Fallback in-memory lookup
    bookedTimes = fallbackAppointments
      .filter((a) => a.appointmentDate === date && (Number(a.stylistId) === Number(stylistId) || !stylistId) && a.status !== 'cancelled')
      .map((a) => a.appointmentTime);
  }

  // Map configured business hours to availability status
  return BUSINESS_HOUR_SLOTS.map((slot) => ({
    time: slot,
    isAvailable: !bookedTimes.includes(slot),
  }));
};

/**
 * Book an appointment with transaction integrity & double booking prevention
 */
export const bookAppointment = async (payload) => {
  const {
    customerName,
    customerPhone,
    customerEmail,
    category,
    serviceName,
    stylistId,
    stylistName,
    appointmentDate,
    appointmentTime,
    specialRequests,
  } = payload;

  // 1. Server-side validation
  if (!customerName || !customerPhone || !customerEmail) {
    const err = new Error('Customer full name, phone number, and email are required');
    err.statusCode = 400;
    throw err;
  }
  if (!category || !serviceName) {
    const err = new Error('Category and service selection are required');
    err.statusCode = 400;
    throw err;
  }
  if (!appointmentDate || !appointmentTime) {
    const err = new Error('Appointment date and time are required');
    err.statusCode = 400;
    throw err;
  }

  // Validate phone format
  const phoneClean = customerPhone.replace(/\D/g, '');
  if (phoneClean.length < 10) {
    const err = new Error('Please enter a valid 10-digit mobile number');
    err.statusCode = 400;
    throw err;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(customerEmail)) {
    const err = new Error('Please enter a valid email address');
    err.statusCode = 400;
    throw err;
  }

  // Validate business hour slots
  if (!BUSINESS_HOUR_SLOTS.includes(appointmentTime)) {
    const err = new Error(`Selected time slot is outside configured business hours (10:00 AM - 08:00 PM)`);
    err.statusCode = 400;
    throw err;
  }

  // Generate unique booking reference: RS-XXXX-XXXX
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const timeCode = Date.now().toString(36).toUpperCase().slice(-4);
  const bookingReference = `RS-${timeCode}-${randomSuffix}`;

  // 2. Database transaction check for duplicate booking
  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Check if slot is already occupied
    const [existing] = await connection.query(
      `SELECT id FROM appointments 
       WHERE appointment_date = ? 
       AND appointment_time = ? 
       AND (stylist_id = ? OR stylist_id IS NULL)
       AND status != 'cancelled'
       FOR UPDATE`,
      [appointmentDate, appointmentTime, stylistId || null]
    );

    if (existing && existing.length > 0) {
      await connection.rollback();
      const conflictErr = new Error(`The selected slot (${appointmentTime} on ${appointmentDate}) is no longer available. Please choose another time or stylist.`);
      conflictErr.statusCode = 409;
      throw conflictErr;
    }

    // Insert appointment
    const [insertResult] = await connection.query(
      `INSERT INTO appointments 
       (booking_reference, customer_name, customer_phone, customer_email, category, service_name, stylist_id, stylist_name, appointment_date, appointment_time, special_requests, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')`,
      [
        bookingReference,
        customerName.trim(),
        customerPhone.trim(),
        customerEmail.trim(),
        category,
        serviceName,
        stylistId || null,
        stylistName || 'First Available Specialist',
        appointmentDate,
        appointmentTime,
        specialRequests ? specialRequests.trim() : null,
      ]
    );

    await connection.commit();
    connection.release();

    logger.info(`Appointment created successfully with reference: ${bookingReference}`);

    return {
      id: insertResult.insertId,
      bookingReference,
      customerName,
      customerPhone,
      customerEmail,
      category,
      serviceName,
      stylistName: stylistName || 'First Available Specialist',
      appointmentDate,
      appointmentTime,
      specialRequests: specialRequests || null,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
  } catch (dbError) {
    if (connection) {
      try { await connection.rollback(); connection.release(); } catch (e) {}
    }

    if (dbError.statusCode === 409) {
      throw dbError;
    }

    // Fallback store handling if MySQL service is offline
    logger.warn(`MySQL write bypassed (${dbError.message}). Operating on synchronized memory store.`);

    // Check duplicate in fallback
    const isConflict = fallbackAppointments.some(
      (a) =>
        a.appointmentDate === appointmentDate &&
        a.appointmentTime === appointmentTime &&
        (Number(a.stylistId) === Number(stylistId) || !stylistId) &&
        a.status !== 'cancelled'
    );

    if (isConflict) {
      const conflictErr = new Error(`The selected slot (${appointmentTime} on ${appointmentDate}) is no longer available. Please select another time or stylist.`);
      conflictErr.statusCode = 409;
      throw conflictErr;
    }

    const fallbackRecord = {
      id: fallbackAppointments.length + 1,
      bookingReference,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      category,
      serviceName,
      stylistId: stylistId || null,
      stylistName: stylistName || 'First Available Specialist',
      appointmentDate,
      appointmentTime,
      specialRequests: specialRequests ? specialRequests.trim() : null,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    fallbackAppointments.push(fallbackRecord);
    return fallbackRecord;
  }
};

/**
 * Fetch booking details by reference
 */
export const fetchAppointmentByReference = async (reference) => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments WHERE booking_reference = ?', [reference]);
    if (rows && rows.length > 0) return rows[0];
  } catch (error) {
    // Look in fallback
  }

  const record = fallbackAppointments.find((a) => a.bookingReference === reference);
  return record || null;
};

/**
 * Fetch all appointments
 */
export const fetchAppointments = async () => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments ORDER BY appointment_date DESC, appointment_time ASC');
    return rows;
  } catch (error) {
    return fallbackAppointments;
  }
};

/**
 * Modify appointment status
 */
export const modifyAppointmentStatus = async (id, status) => {
  try {
    await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    return { id, status };
  } catch (error) {
    const item = fallbackAppointments.find((a) => a.id === Number(id));
    if (item) item.status = status;
    return { id, status };
  }
};

/**
 * Modify appointment status by booking reference (for Admin management)
 */
export const modifyAppointmentStatusByRef = async (bookingReference, status, notes = '') => {
  try {
    await pool.query(
      `UPDATE appointments 
       SET status = ?, 
           special_requests = CONCAT(COALESCE(special_requests, ''), ?) 
       WHERE booking_reference = ?`,
      [status, notes ? ` [Admin Note: ${notes}]` : '', bookingReference]
    );
  } catch (err) {}

  const item = fallbackAppointments.find((a) => a.bookingReference === bookingReference);
  if (item) {
    item.status = status;
    if (notes) {
      item.specialRequests = `${item.specialRequests || ''} [Admin Note: ${notes}]`;
    }
    return item;
  }
  return { bookingReference, status };
};

/**
 * Fetch all stylists including availability status for Admin
 */
export const fetchStylistsAdmin = async () => {
  try {
    const [rows] = await pool.query('SELECT * FROM stylists ORDER BY id ASC');
    if (rows && rows.length > 0) return rows;
  } catch (err) {}

  return STUDIO_SPECIALISTS.map((s) => ({
    ...s,
    is_available: s.is_available !== undefined ? s.is_available : true,
  }));
};

/**
 * Add a new Stylist Specialist
 */
export const addStylistAdmin = async ({ name, category, title, experienceFocus, isAvailable = true }) => {
  if (!name || !category || !title) {
    const err = new Error('Stylist name, saloon category, and title are required.');
    err.statusCode = 400;
    throw err;
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO stylists (name, category, title, experience_focus, is_available)
       VALUES (?, ?, ?, ?, ?)`,
      [name.trim(), category.toLowerCase(), title.trim(), experienceFocus || null, !!isAvailable]
    );

    return {
      id: result.insertId,
      name: name.trim(),
      category: category.toLowerCase(),
      title: title.trim(),
      experience_focus: experienceFocus || null,
      is_available: !!isAvailable,
    };
  } catch (err) {
    const newStylist = {
      id: STUDIO_SPECIALISTS.length + 1,
      name: name.trim(),
      category: category.toLowerCase(),
      title: title.trim(),
      experienceFocus: experienceFocus || null,
      experience_focus: experienceFocus || null,
      is_available: !!isAvailable,
    };
    STUDIO_SPECIALISTS.push(newStylist);
    return newStylist;
  }
};

/**
 * Update Stylist Specialist
 */
export const updateStylistAdmin = async (id, { name, category, title, experienceFocus, isAvailable }) => {
  const numId = Number(id);

  try {
    await pool.query(
      `UPDATE stylists 
       SET name = COALESCE(?, name),
           category = COALESCE(?, category),
           title = COALESCE(?, title),
           experience_focus = COALESCE(?, experience_focus),
           is_available = COALESCE(?, is_available)
       WHERE id = ?`,
      [
        name ? name.trim() : null,
        category ? category.toLowerCase() : null,
        title ? title.trim() : null,
        experienceFocus !== undefined ? experienceFocus : null,
        isAvailable !== undefined ? !!isAvailable : null,
        numId,
      ]
    );
  } catch (err) {}

  const target = STUDIO_SPECIALISTS.find((s) => s.id === numId);
  if (target) {
    if (name) target.name = name.trim();
    if (category) target.category = category.toLowerCase();
    if (title) target.title = title.trim();
    if (experienceFocus !== undefined) {
      target.experienceFocus = experienceFocus;
      target.experience_focus = experienceFocus;
    }
    if (isAvailable !== undefined) target.is_available = !!isAvailable;
    return target;
  }

  return { id: numId, name, category, title, experienceFocus, isAvailable };
};

/**
 * Toggle Stylist Availability
 */
export const toggleStylistAvailabilityAdmin = async (id) => {
  const numId = Number(id);
  const stylists = await fetchStylistsAdmin();
  const found = stylists.find((s) => s.id === numId);
  if (!found) {
    const err = new Error('Stylist not found');
    err.statusCode = 404;
    throw err;
  }

  const currentAvailable = found.is_available !== undefined ? found.is_available : true;
  return updateStylistAdmin(numId, { isAvailable: !currentAvailable });
};

