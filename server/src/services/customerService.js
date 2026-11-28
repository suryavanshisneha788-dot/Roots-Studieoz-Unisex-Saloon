import pool from '../config/db.js';
import { logger } from '../utils/logger.js';
import { hashPassword, verifyPassword, generateCustomerToken } from '../utils/security.js';

// Synchronized in-memory fallback store for customers
export const fallbackCustomers = [
  {
    id: 1,
    name: 'Valued Atelier Guest',
    email: 'guest@rootsstudios.in',
    phone: '9876543210',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'hair',
    notes: 'Prefers morning sessions with gentle botanical styling',
    createdAt: '2026-11-01T10:00:00.000Z',
  },
  {
    id: 2,
    name: 'Pooja Deshmukh',
    email: 'pooja@gmail.com',
    phone: '9822334455',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'hair',
    notes: 'Allergic to harsh chemical dyes. Prefers organic keratin treatments.',
    createdAt: '2026-11-05T11:30:00.000Z',
  },
  {
    id: 3,
    name: 'Rahul Shinde',
    email: 'rahul@gmail.com',
    phone: '9876543211',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'skin',
    notes: 'Regular monthly deep pore facial & scalp rejuvenation client.',
    createdAt: '2026-11-08T14:15:00.000Z',
  },
  {
    id: 4,
    name: 'Snehal Kadam',
    email: 'snehal@gmail.com',
    phone: '9890123456',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'makeup',
    notes: 'Bride-to-be. High definition bridal package reserved with trial.',
    createdAt: '2026-11-10T16:00:00.000Z',
  },
  {
    id: 5,
    name: 'Ananya Joshi',
    email: 'ananya@gmail.com',
    phone: '9823456789',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'nails',
    notes: 'Polygel sculpted extensions & champagne foil nail art enthusiast.',
    createdAt: '2026-11-12T09:45:00.000Z',
  },
  {
    id: 6,
    name: 'Amit Patil',
    email: 'amit@gmail.com',
    phone: '9850123456',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'hair',
    notes: 'Executive grooming with razor-edged precision taper fade.',
    createdAt: '2026-11-14T12:00:00.000Z',
  },
  {
    id: 7,
    name: 'Priya Jadhav',
    email: 'priya@gmail.com',
    phone: '9860234567',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'skin',
    notes: 'Squalane & rosehip cellular hydration protocol.',
    createdAt: '2026-11-15T15:30:00.000Z',
  },
  {
    id: 8,
    name: 'Vikram Mane',
    email: 'vikram@gmail.com',
    phone: '9871234560',
    passwordHash: 'bd2a0d77b0b3bb3fb91967ef947b311b65783ebacd8eaaa0b773bee021252e0c186602982b6ef9824ffdac2449f9d5f9bdc892479778e2d6c2c9e748927e4c12',
    salt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    preferredCategory: 'hair',
    notes: 'Balayage hair styling client.',
    createdAt: '2026-11-16T17:10:00.000Z',
  },
];

/**
 * Validate customer registration input
 */
const validateCustomerInput = ({ name, email, phone, password }) => {
  if (!name || name.trim().length < 2) {
    const err = new Error('Full name must be at least 2 characters.');
    err.statusCode = 400;
    throw err;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    const err = new Error('Please provide a valid email address.');
    err.statusCode = 400;
    throw err;
  }

  const phoneRegex = /^[0-9+() -]{7,16}$/;
  if (!phone || !phoneRegex.test(phone.trim())) {
    const err = new Error('Please provide a valid contact mobile number.');
    err.statusCode = 400;
    throw err;
  }

  if (password !== undefined && (!password || password.length < 6)) {
    const err = new Error('Password must be at least 6 characters.');
    err.statusCode = 400;
    throw err;
  }
};

/**
 * Register a new customer
 */
export const registerCustomer = async ({ name, email, phone, password, preferredCategory }) => {
  validateCustomerInput({ name, email, phone, password });

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPhone = phone.trim();
  const cleanName = name.trim();

  // 1. Check existing customer in MySQL
  try {
    const [existing] = await pool.query(
      'SELECT id FROM customers WHERE email = ? OR phone = ? LIMIT 1',
      [normalizedEmail, normalizedPhone]
    );

    if (existing && existing.length > 0) {
      const err = new Error('An account with this email or mobile number already exists. Please sign in.');
      err.statusCode = 409;
      throw err;
    }
  } catch (dbErr) {
    if (dbErr.statusCode === 409) throw dbErr;
    // Fallback check
    const existsInFallback = fallbackCustomers.some(
      (c) => c.email.toLowerCase() === normalizedEmail || c.phone === normalizedPhone
    );
    if (existsInFallback) {
      const err = new Error('An account with this email or mobile number already exists. Please sign in.');
      err.statusCode = 409;
      throw err;
    }
  }

  // 2. Hash password securely
  const { hash, salt } = hashPassword(password);

  // 3. Insert customer
  let customerId = Date.now();
  try {
    const [result] = await pool.query(
      `INSERT INTO customers (name, email, phone, password_hash, salt, preferred_category)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [cleanName, normalizedEmail, normalizedPhone, hash, salt, preferredCategory || 'hair']
    );
    if (result && result.insertId) {
      customerId = result.insertId;
    }
  } catch (insertErr) {
    logger.warn(`MySQL write bypassed (${insertErr.message}). Recording in fallback store.`);
    customerId = fallbackCustomers.length + 1;
    fallbackCustomers.push({
      id: customerId,
      name: cleanName,
      email: normalizedEmail,
      phone: normalizedPhone,
      passwordHash: hash,
      salt,
      preferredCategory: preferredCategory || 'hair',
      notes: '',
      createdAt: new Date().toISOString(),
    });
  }

  // 4. Generate Auth Token
  const token = generateCustomerToken({
    id: customerId,
    name: cleanName,
    email: normalizedEmail,
    phone: normalizedPhone,
  });

  return {
    token,
    customer: {
      id: customerId,
      name: cleanName,
      email: normalizedEmail,
      phone: normalizedPhone,
      preferredCategory: preferredCategory || 'hair',
    },
  };
};

/**
 * Sign in existing customer
 */
export const loginCustomer = async ({ emailOrPhone, password }) => {
  if (!emailOrPhone || !password) {
    const err = new Error('Email/phone and password are required.');
    err.statusCode = 400;
    throw err;
  }

  const query = emailOrPhone.trim().toLowerCase();
  let userRecord = null;

  // 1. Try MySQL lookup
  try {
    const [rows] = await pool.query(
      'SELECT * FROM customers WHERE LOWER(email) = ? OR phone = ? LIMIT 1',
      [query, query]
    );
    if (rows && rows.length > 0) {
      userRecord = rows[0];
    }
  } catch (err) {}

  // 2. Fallback lookup if not found
  if (!userRecord) {
    userRecord = fallbackCustomers.find(
      (c) => c.email.toLowerCase() === query || c.phone === query || (query === 'guest@rootsstudieoz.in' && c.id === 1)
    );
  }

  if (!userRecord) {
    const err = new Error('No customer account found with these credentials. Please register first.');
    err.statusCode = 401;
    throw err;
  }

  // 3. Verify password
  const storedHash = userRecord.password_hash || userRecord.passwordHash;
  const storedSalt = userRecord.salt;

  const isValid = verifyPassword(password, storedHash, storedSalt);
  if (!isValid) {
    const err = new Error('Incorrect password. Please verify your credentials.');
    err.statusCode = 401;
    throw err;
  }

  const customerId = userRecord.id;
  const customerName = userRecord.name;
  const customerEmail = userRecord.email;
  const customerPhone = userRecord.phone;

  const token = generateCustomerToken({
    id: customerId,
    name: customerName,
    email: customerEmail,
    phone: customerPhone,
  });

  return {
    token,
    customer: {
      id: customerId,
      name: customerName,
      email: customerEmail,
      phone: customerPhone,
      preferredCategory: userRecord.preferred_category || userRecord.preferredCategory || 'hair',
      notes: userRecord.notes || '',
    },
  };
};

/**
 * Get Customer Profile by ID
 */
export const getCustomerProfile = async (customerId, email) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, preferred_category, notes, created_at FROM customers WHERE id = ? OR email = ? LIMIT 1',
      [customerId, email]
    );
    if (rows && rows.length > 0) return rows[0];
  } catch (err) {}

  const mem = fallbackCustomers.find((c) => c.id === Number(customerId) || c.email === email);
  if (mem) {
    return {
      id: mem.id,
      name: mem.name,
      email: mem.email,
      phone: mem.phone,
      preferredCategory: mem.preferredCategory,
      notes: mem.notes,
      createdAt: mem.createdAt,
    };
  }

  return null;
};

/**
 * Update Customer Profile
 */
export const updateCustomerProfile = async (customerId, { name, phone, preferredCategory, notes }) => {
  if (name && name.trim().length < 2) {
    const err = new Error('Name must be at least 2 characters.');
    err.statusCode = 400;
    throw err;
  }

  try {
    await pool.query(
      `UPDATE customers SET 
       name = COALESCE(?, name), 
       phone = COALESCE(?, phone), 
       preferred_category = COALESCE(?, preferred_category), 
       notes = COALESCE(?, notes) 
       WHERE id = ?`,
      [name ? name.trim() : null, phone ? phone.trim() : null, preferredCategory || null, notes || null, customerId]
    );
  } catch (err) {
    // In-memory fallback
    const mem = fallbackCustomers.find((c) => c.id === Number(customerId));
    if (mem) {
      if (name) mem.name = name.trim();
      if (phone) mem.phone = phone.trim();
      if (preferredCategory) mem.preferredCategory = preferredCategory;
      if (notes !== undefined) mem.notes = notes;
    }
  }

  return {
    id: customerId,
    name,
    phone,
    preferredCategory,
    notes,
  };
};

/**
 * Fetch Customer Dashboard Overview & Metrics
 */
export const getCustomerDashboardMetrics = async (customerEmail, customerPhone) => {
  const normEmail = (customerEmail || '').toLowerCase();
  const normPhone = (customerPhone || '').trim();

  let appointments = [];
  let payments = [];

  // 1. Fetch appointments from MySQL or fallback
  try {
    const [appRows] = await pool.query(
      `SELECT * FROM appointments 
       WHERE LOWER(customer_email) = ? OR customer_phone = ? 
       ORDER BY appointment_date DESC, appointment_time ASC`,
      [normEmail, normPhone]
    );
    appointments = appRows || [];
  } catch (err) {
    // Query appointmentService fallback
    const { fetchAppointments } = await import('./appointmentService.js');
    const all = await fetchAppointments();
    appointments = all.filter(
      (a) =>
        (a.customerEmail || a.customer_email || '').toLowerCase() === normEmail ||
        (a.customerPhone || a.customer_phone || '').trim() === normPhone
    );
  }

  // 2. Fetch payments for customer
  payments = await getCustomerPayments(customerEmail, customerPhone);

  // 3. Compute Metrics
  const today = new Date().toISOString().split('T')[0];

  let upcomingCount = 0;
  let completedCount = 0;
  let cancelledCount = 0;
  let totalSpend = 0;
  let pendingPaymentsCount = 0;

  appointments.forEach((apt) => {
    const status = (apt.status || 'confirmed').toLowerCase();
    const aptDate = apt.appointment_date ? new Date(apt.appointment_date).toISOString().split('T')[0] : apt.appointmentDate;
    const paymentStatus = (apt.payment_status || apt.paymentStatus || 'unpaid').toLowerCase();

    if (status === 'cancelled') {
      cancelledCount++;
    } else if (status === 'completed' || (aptDate && aptDate < today)) {
      completedCount++;
    } else {
      upcomingCount++;
    }

    if (paymentStatus === 'unpaid' || paymentStatus === 'pending' || paymentStatus === 'pay_at_studio') {
      if (status !== 'cancelled') pendingPaymentsCount++;
    }
  });

  payments.forEach((p) => {
    const pStatus = (p.payment_status || p.paymentStatus || '').toLowerCase();
    const amount = Number(p.amount) || 0;
    if (pStatus === 'paid') {
      totalSpend += amount;
    }
  });

  return {
    metrics: {
      totalAppointments: appointments.length,
      upcomingAppointments: upcomingCount,
      completedAppointments: completedCount,
      cancelledAppointments: cancelledCount,
      totalSpend,
      pendingPayments: pendingPaymentsCount,
    },
    recentAppointments: appointments.slice(0, 4),
    recentPayments: payments.slice(0, 4),
  };
};

/**
 * Fetch all appointments for a customer with filtering and search
 */
export const getCustomerAppointments = async (customerEmail, customerPhone, { filter = 'all', search = '' }) => {
  const normEmail = (customerEmail || '').toLowerCase();
  const normPhone = (customerPhone || '').trim();

  let appointments = [];

  try {
    const [rows] = await pool.query(
      `SELECT * FROM appointments 
       WHERE (LOWER(customer_email) = ? OR customer_phone = ?) 
       ORDER BY appointment_date DESC, appointment_time ASC`,
      [normEmail, normPhone]
    );
    appointments = rows || [];
  } catch (err) {
    const { fetchAppointments } = await import('./appointmentService.js');
    const all = await fetchAppointments();
    appointments = all.filter(
      (a) =>
        (a.customerEmail || a.customer_email || '').toLowerCase() === normEmail ||
        (a.customerPhone || a.customer_phone || '').trim() === normPhone
    );
  }

  const today = new Date().toISOString().split('T')[0];

  // Standardize keys for consistent frontend display
  let result = appointments.map((a) => {
    const aptDate = a.appointment_date ? new Date(a.appointment_date).toISOString().split('T')[0] : a.appointmentDate;
    const rawStatus = (a.status || 'confirmed').toLowerCase();
    let displayStatus = rawStatus;

    if (rawStatus === 'confirmed' && aptDate && aptDate < today) {
      displayStatus = 'completed';
    }

    return {
      id: a.id,
      bookingReference: a.booking_reference || a.bookingReference,
      customerName: a.customer_name || a.customerName,
      customerPhone: a.customer_phone || a.customerPhone,
      customerEmail: a.customer_email || a.customerEmail,
      category: a.category,
      serviceName: a.service_name || a.serviceName,
      stylistId: a.stylist_id || a.stylistId,
      stylistName: a.stylist_name || a.stylistName,
      appointmentDate: aptDate,
      appointmentTime: a.appointment_time || a.appointmentTime,
      specialRequests: a.special_requests || a.specialRequests,
      status: displayStatus,
      rawStatus,
      paymentStatus: a.payment_status || a.paymentStatus || 'unpaid',
      paymentMethod: a.payment_method || a.paymentMethod || null,
      transactionReference: a.transaction_reference || a.transactionReference || null,
      createdAt: a.created_at || a.createdAt,
    };
  });

  // Apply Filter
  if (filter === 'upcoming') {
    result = result.filter((a) => a.status === 'confirmed');
  } else if (filter === 'completed') {
    result = result.filter((a) => a.status === 'completed');
  } else if (filter === 'cancelled') {
    result = result.filter((a) => a.status === 'cancelled');
  }

  // Apply Search
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (a) =>
        a.serviceName.toLowerCase().includes(q) ||
        (a.stylistName && a.stylistName.toLowerCase().includes(q)) ||
        a.bookingReference.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }

  return result;
};

/**
 * Cancel appointment (Rules: only upcoming appointments can be cancelled)
 */
export const cancelCustomerAppointment = async (bookingReference, customerEmail, customerPhone, reason) => {
  if (!bookingReference) {
    const err = new Error('Booking reference is required.');
    err.statusCode = 400;
    throw err;
  }

  const normEmail = (customerEmail || '').toLowerCase();
  const normPhone = (customerPhone || '').trim();

  let appointment = null;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM appointments WHERE booking_reference = ? AND (LOWER(customer_email) = ? OR customer_phone = ?) LIMIT 1',
      [bookingReference, normEmail, normPhone]
    );
    if (rows && rows.length > 0) appointment = rows[0];
  } catch (err) {}

  if (!appointment) {
    const { fetchAppointments } = await import('./appointmentService.js');
    const all = await fetchAppointments();
    appointment = all.find(
      (a) =>
        (a.bookingReference === bookingReference || a.booking_reference === bookingReference) &&
        ((a.customerEmail || a.customer_email || '').toLowerCase() === normEmail ||
          (a.customerPhone || a.customer_phone || '').trim() === normPhone)
    );
  }

  if (!appointment) {
    const err = new Error('Appointment not found or you do not have permission to modify this reservation.');
    err.statusCode = 404;
    throw err;
  }

  const currentStatus = (appointment.status || '').toLowerCase();
  if (currentStatus === 'cancelled') {
    const err = new Error('This appointment has already been cancelled.');
    err.statusCode = 400;
    throw err;
  }

  if (currentStatus === 'completed') {
    const err = new Error('Completed saloon experiences cannot be cancelled.');
    err.statusCode = 400;
    throw err;
  }

  // Cancellation cancellation rule: update status to cancelled
  const noteSuffix = reason ? ` [Cancelled by customer: ${reason}]` : ' [Cancelled by customer]';

  try {
    await pool.query(
      `UPDATE appointments 
       SET status = 'cancelled', 
           special_requests = CONCAT(COALESCE(special_requests, ''), ?) 
       WHERE booking_reference = ?`,
      [noteSuffix, bookingReference]
    );
  } catch (err) {
    // In-memory fallback
    appointment.status = 'cancelled';
    appointment.specialRequests = (appointment.specialRequests || '') + noteSuffix;
  }

  return {
    bookingReference,
    status: 'cancelled',
    message: 'Your appointment reservation has been successfully cancelled.',
  };
};

/**
 * Fetch Payment Records for Customer
 */
export const getCustomerPayments = async (customerEmail, customerPhone) => {
  const normEmail = (customerEmail || '').toLowerCase().trim();
  const normPhone = (customerPhone || '').trim();

  let payments = [];

  // 1. Fetch directly from paymentService
  try {
    const { fetchPaymentsByCustomer } = await import('./paymentService.js');
    const directPayments = await fetchPaymentsByCustomer(normEmail, normPhone);
    if (directPayments && directPayments.length > 0) {
      payments = directPayments;
    }
  } catch (err) {}

  // 2. Cross-reference with customer's appointments
  try {
    const { fetchAppointments } = await import('./appointmentService.js');
    const { fetchPaymentByReference, fetchPaymentByBookingRef } = await import('./paymentService.js');
    
    const userApps = (await fetchAppointments()).filter(
      (a) =>
        (a.customerEmail || a.customer_email || '').toLowerCase().trim() === normEmail ||
        (a.customerPhone || a.customer_phone || '').trim() === normPhone
    );

    for (const a of userApps) {
      const bookingRef = a.bookingReference || a.booking_reference;
      const txnRef = a.transactionReference || a.transaction_reference;

      let p = null;
      if (bookingRef) {
        p = await fetchPaymentByBookingRef(bookingRef);
      }
      if (!p && txnRef) {
        p = await fetchPaymentByReference(txnRef);
      }

      if (p) {
        const pTxn = p.transactionReference || p.transaction_reference;
        const exists = payments.some((x) => (x.transactionReference || x.transaction_reference) === pTxn);
        if (!exists) {
          payments.push(p);
        }
      } else if (
        (a.paymentStatus === 'paid' || a.payment_status === 'paid' ||
         a.paymentStatus === 'pay_at_studio' || a.payment_status === 'pay_at_studio') &&
        txnRef
      ) {
        const exists = payments.some((x) => (x.transactionReference || x.transaction_reference) === txnRef);
        if (!exists) {
          payments.push({
            transactionReference: txnRef,
            transaction_reference: txnRef,
            bookingReference: bookingRef,
            booking_reference: bookingRef,
            amount: Number(a.price) || 950,
            currency: 'INR',
            paymentMethod: a.paymentMethod || a.payment_method || (a.paymentStatus === 'pay_at_studio' ? 'cash' : 'online'),
            payment_method: a.paymentMethod || a.payment_method || (a.paymentStatus === 'pay_at_studio' ? 'cash' : 'online'),
            paymentStatus: a.paymentStatus || a.payment_status || 'paid',
            payment_status: a.paymentStatus || a.payment_status || 'paid',
            serviceName: a.serviceName || a.service_name || 'Saloon Experience',
            service_name: a.serviceName || a.service_name || 'Saloon Experience',
            customerName: a.customerName || a.customer_name || 'Valued Guest',
            customer_name: a.customerName || a.customer_name || 'Valued Guest',
            createdAt: a.createdAt || a.created_at || new Date().toISOString(),
            created_at: a.createdAt || a.created_at || new Date().toISOString(),
          });
        }
      }
    }
  } catch (err) {}

  // 3. Format consistently for frontend
  return payments.map((p) => ({
    transactionReference: p.transactionReference || p.transaction_reference,
    bookingReference: p.bookingReference || p.booking_reference,
    amount: Number(p.amount) || 0,
    currency: p.currency || 'INR',
    paymentMethod: p.paymentMethod || p.payment_method || 'online',
    paymentStatus: p.paymentStatus || p.payment_status || 'pending',
    serviceName: p.serviceName || p.service_name || 'Saloon Experience',
    customerName: p.customerName || p.customer_name || 'Valued Guest',
    createdAt: p.createdAt || p.created_at || p.paidAt || new Date().toISOString(),
  }));
};

/**
 * Fetch all registered customers for Admin Console
 * Sanitizes all records (strips passwordHash and salt)
 */
export const fetchAllCustomersAdmin = async (search = '') => {
  let list = [];
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, preferred_category, notes, created_at, updated_at FROM customers ORDER BY created_at DESC'
    );
    if (rows && rows.length > 0) {
      list = rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        preferredCategory: r.preferred_category,
        notes: r.notes || '',
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      }));
    }
  } catch (dbErr) {}

  if (list.length === 0) {
    list = fallbackCustomers.map(({ id, name, email, phone, preferredCategory, notes, createdAt }) => ({
      id,
      name,
      email,
      phone,
      preferredCategory,
      notes: notes || '',
      createdAt,
    }));
  }

  if (search) {
    const s = search.toLowerCase().trim();
    list = list.filter(
      (c) =>
        (c.name && c.name.toLowerCase().includes(s)) ||
        (c.email && c.email.toLowerCase().includes(s)) ||
        (c.phone && c.phone.includes(s))
    );
  }

  return list;
};

/**
 * Fetch detailed customer profile for Admin with history
 */
export const fetchCustomerByIdAdmin = async (id) => {
  const numId = Number(id);
  let customer = null;

  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, preferred_category, notes, created_at FROM customers WHERE id = ? LIMIT 1',
      [numId]
    );
    if (rows && rows.length > 0) {
      const r = rows[0];
      customer = {
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        preferredCategory: r.preferred_category,
        notes: r.notes,
        createdAt: r.created_at,
      };
    }
  } catch (err) {}

  if (!customer) {
    const found = fallbackCustomers.find((c) => c.id === numId);
    if (found) {
      customer = {
        id: found.id,
        name: found.name,
        email: found.email,
        phone: found.phone,
        preferredCategory: found.preferredCategory,
        notes: found.notes,
        createdAt: found.createdAt,
      };
    }
  }

  return customer;
};

