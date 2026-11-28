import pool from '../config/db.js';
import { logger } from '../utils/logger.js';
import { generateAdminToken, verifyPassword, hashPassword } from '../utils/security.js';
import {
  fetchAppointments,
  modifyAppointmentStatusByRef,
  fetchStylistsAdmin,
  addStylistAdmin,
  updateStylistAdmin,
  toggleStylistAvailabilityAdmin,
} from './appointmentService.js';
import {
  fetchAllPaymentsAdmin,
  fetchPaymentByReference,
} from './paymentService.js';
import {
  fetchAllCustomersAdmin,
  fetchCustomerByIdAdmin,
} from './customerService.js';
import {
  fetchServicesAdmin,
  addService,
  updateService,
  toggleServiceStatus,
  deleteServiceSafe,
} from './salonService.js';

// Default Luxury Atelier Admin Credentials
const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@rootsstudios.in';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@Roots2026';
const DEFAULT_ADMIN_NAME = 'Master Atelier Director';

/**
 * Authenticate Administrator
 */
export const authenticateAdmin = async ({ email, password }) => {
  if (!email || !password) {
    const err = new Error('Administrative email and password are required.');
    err.statusCode = 400;
    throw err;
  }

  const cleanEmail = email.trim().toLowerCase();

  // 1. Check default credentials (supports both rootsstudieoz.in and rootsstudios.in)
  if ((cleanEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() || cleanEmail === 'admin@rootsstudieoz.in') && password === DEFAULT_ADMIN_PASSWORD) {
    const adminUser = {
      id: 1,
      name: DEFAULT_ADMIN_NAME,
      email: DEFAULT_ADMIN_EMAIL,
      role: 'admin',
    };
    const token = generateAdminToken(adminUser);
    return { token, admin: adminUser };
  }

  // 2. Fallback check in MySQL admins table if configured
  try {
    const [rows] = await pool.query('SELECT * FROM admins WHERE LOWER(email) = ? LIMIT 1', [cleanEmail]);
    if (rows && rows.length > 0) {
      const adminRow = rows[0];
      const isValid = verifyPassword(password, adminRow.password_hash, adminRow.salt);
      if (isValid) {
        const adminUser = {
          id: adminRow.id,
          name: adminRow.name || DEFAULT_ADMIN_NAME,
          email: adminRow.email,
          role: 'admin',
        };
        const token = generateAdminToken(adminUser);
        return { token, admin: adminUser };
      }
    }
  } catch (dbErr) {}

  const err = new Error('Invalid administrative credentials. Please verify your email and password.');
  err.statusCode = 401;
  throw err;
};

/**
 * Get Real-time Dashboard Overview Statistics
 * Aggregates all authentic records across appointments, payments, customers, services, and stylists
 */
export const getAdminDashboardStats = async () => {
  const [appointments, payments, customers, services, stylists] = await Promise.all([
    fetchAppointments(),
    fetchAllPaymentsAdmin(),
    fetchAllCustomersAdmin(),
    fetchServicesAdmin(),
    fetchStylistsAdmin(),
  ]);

  const todayStr = new Date().toISOString().split('T')[0];

  // Appointment counts
  const totalAppointments = appointments.length;
  const todayAppointments = appointments.filter(
    (a) => (a.appointmentDate || a.appointment_date) === todayStr
  ).length;

  const upcomingAppointments = appointments.filter((a) => {
    const date = a.appointmentDate || a.appointment_date;
    const status = a.status;
    return date >= todayStr && (status === 'confirmed' || status === 'pending');
  }).length;

  const completedAppointments = appointments.filter((a) => a.status === 'completed').length;
  const cancelledAppointments = appointments.filter((a) => a.status === 'cancelled').length;

  // Payments & Revenue
  const paidPayments = payments.filter((p) => p.paymentStatus === 'paid');
  const pendingPayments = payments.filter((p) => p.paymentStatus === 'pending');

  const totalRevenue = paidPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const pendingRevenue = pendingPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

  // Active counts
  const totalCustomers = customers.length;
  const totalActiveServices = services.filter((s) => s.is_active || s.isActive).length;
  const totalStylists = stylists.length;

  // Recent feeds
  const recentBookings = [...appointments]
    .sort((a, b) => new Date(b.createdAt || b.created_at || 0) - new Date(a.createdAt || a.created_at || 0))
    .slice(0, 7)
    .map((a) => ({
      bookingReference: a.bookingReference || a.booking_reference,
      customerName: a.customerName || a.customer_name,
      customerPhone: a.customerPhone || a.customer_phone,
      serviceName: a.serviceName || a.service_name,
      category: a.category,
      stylistName: a.stylistName || a.stylist_name,
      appointmentDate: a.appointmentDate || a.appointment_date,
      appointmentTime: a.appointmentTime || a.appointment_time,
      status: a.status,
      paymentStatus: a.paymentStatus || a.payment_status || 'unpaid',
      createdAt: a.createdAt || a.created_at,
    }));

  const recentPaymentsFeed = [...payments]
    .sort((a, b) => new Date(b.createdAt || b.paidAt || 0) - new Date(a.createdAt || a.paidAt || 0))
    .slice(0, 7);

  return {
    overview: {
      totalAppointments,
      todayAppointments,
      upcomingAppointments,
      completedAppointments,
      cancelledAppointments,
      totalCustomers,
      totalActiveServices,
      totalStylists,
      totalRevenue,
      pendingRevenue,
      successfulPaymentsCount: paidPayments.length,
      pendingPaymentsCount: pendingPayments.length,
    },
    recentBookings,
    recentPayments: recentPaymentsFeed,
  };
};

/**
 * Fetch and Filter Appointments for Admin Master Table
 */
export const getAdminAppointments = async (filters = {}) => {
  const all = await fetchAppointments();
  let list = [...all];

  if (filters.status && filters.status !== 'all') {
    list = list.filter((a) => a.status === filters.status);
  }

  if (filters.category && filters.category !== 'all') {
    const cat = filters.category.toLowerCase().replace(' studio', '');
    list = list.filter((a) => (a.category || '').toLowerCase().includes(cat));
  }

  if (filters.stylistId && filters.stylistId !== 'all') {
    list = list.filter((a) => Number(a.stylistId || a.stylist_id) === Number(filters.stylistId));
  }

  if (filters.date) {
    list = list.filter((a) => (a.appointmentDate || a.appointment_date) === filters.date);
  }

  if (filters.search) {
    const s = filters.search.toLowerCase().trim();
    list = list.filter((a) => {
      const bRef = (a.bookingReference || a.booking_reference || '').toLowerCase();
      const cName = (a.customerName || a.customer_name || '').toLowerCase();
      const cEmail = (a.customerEmail || a.customer_email || '').toLowerCase();
      const cPhone = (a.customerPhone || a.customer_phone || '').toLowerCase();
      const sName = (a.serviceName || a.service_name || '').toLowerCase();
      return bRef.includes(s) || cName.includes(s) || cEmail.includes(s) || cPhone.includes(s) || sName.includes(s);
    });
  }

  // Sort descending by date and time
  list.sort((a, b) => {
    const dateA = a.appointmentDate || a.appointment_date || '';
    const dateB = b.appointmentDate || b.appointment_date || '';
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    const timeA = a.appointmentTime || a.appointment_time || '';
    const timeB = b.appointmentTime || b.appointment_time || '';
    return timeA.localeCompare(timeB);
  });

  return list.map((a) => ({
    id: a.id,
    bookingReference: a.bookingReference || a.booking_reference,
    customerName: a.customerName || a.customer_name,
    customerPhone: a.customerPhone || a.customer_phone,
    customerEmail: a.customerEmail || a.customer_email,
    category: a.category,
    serviceName: a.serviceName || a.service_name,
    stylistId: a.stylistId || a.stylist_id,
    stylistName: a.stylistName || a.stylist_name || 'Studio Specialist',
    appointmentDate: a.appointmentDate || a.appointment_date,
    appointmentTime: a.appointmentTime || a.appointment_time,
    specialRequests: a.specialRequests || a.special_requests || '',
    status: a.status || 'confirmed',
    paymentStatus: a.paymentStatus || a.payment_status || 'unpaid',
    paymentMethod: a.paymentMethod || a.payment_method || 'none',
    transactionReference: a.transactionReference || a.transaction_reference || null,
    createdAt: a.createdAt || a.created_at || new Date().toISOString(),
  }));
};

/**
 * Update Status of an Appointment (Confirm, Complete, Cancel)
 */
export const updateAppointmentStatusAdmin = async (bookingReference, { status, notes }) => {
  if (!bookingReference || !status) {
    const err = new Error('Booking reference and new status are required.');
    err.statusCode = 400;
    throw err;
  }

  const validStatuses = ['confirmed', 'completed', 'cancelled', 'pending'];
  if (!validStatuses.includes(status)) {
    const err = new Error(`Invalid status: ${status}. Must be one of: ${validStatuses.join(', ')}`);
    err.statusCode = 400;
    throw err;
  }

  return modifyAppointmentStatusByRef(bookingReference, status, notes);
};

/**
 * Get Customers Directory with aggregated metrics
 */
export const getAdminCustomers = async (search = '') => {
  const [customers, appointments, payments] = await Promise.all([
    fetchAllCustomersAdmin(search),
    fetchAppointments(),
    fetchAllPaymentsAdmin(),
  ]);

  return customers.map((c) => {
    const emailNorm = (c.email || '').toLowerCase().trim();
    const phoneNorm = (c.phone || '').trim();

    // Match appointments
    const clientApps = appointments.filter(
      (a) =>
        (a.customerEmail || a.customer_email || '').toLowerCase().trim() === emailNorm ||
        (a.customerPhone || a.customer_phone || '').trim() === phoneNorm
    );

    // Match payments
    const clientPayments = payments.filter(
      (p) =>
        (p.customerEmail || p.customer_email || '').toLowerCase().trim() === emailNorm ||
        (p.customerPhone || p.customer_phone || '').trim() === phoneNorm
    );

    const totalSpend = clientPayments
      .filter((p) => p.paymentStatus === 'paid')
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    const sortedApps = [...clientApps].sort(
      (a, b) => new Date(b.appointmentDate || b.appointment_date) - new Date(a.appointmentDate || a.appointment_date)
    );

    return {
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      preferredCategory: c.preferredCategory || 'hair',
      notes: c.notes || '',
      totalBookings: clientApps.length,
      totalSpend,
      lastAppointment: sortedApps[0] ? (sortedApps[0].appointmentDate || sortedApps[0].appointment_date) : null,
      createdAt: c.createdAt,
    };
  });
};

/**
 * Get Detailed Customer Profile with Booking & Payment History
 */
export const getAdminCustomerDetails = async (id) => {
  const customer = await fetchCustomerByIdAdmin(id);
  if (!customer) {
    const err = new Error('Customer account not found.');
    err.statusCode = 404;
    throw err;
  }

  const [allAppointments, allPayments] = await Promise.all([
    fetchAppointments(),
    fetchAllPaymentsAdmin(),
  ]);

  const emailNorm = (customer.email || '').toLowerCase().trim();
  const phoneNorm = (customer.phone || '').trim();

  const appointments = allAppointments
    .filter(
      (a) =>
        (a.customerEmail || a.customer_email || '').toLowerCase().trim() === emailNorm ||
        (a.customerPhone || a.customer_phone || '').trim() === phoneNorm
    )
    .sort((a, b) => new Date(b.appointmentDate || b.appointment_date) - new Date(a.appointmentDate || a.appointment_date));

  const payments = allPayments
    .filter(
      (p) =>
        (p.customerEmail || p.customer_email || '').toLowerCase().trim() === emailNorm ||
        (p.customerPhone || p.customer_phone || '').trim() === phoneNorm
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const totalSpend = payments
    .filter((p) => p.paymentStatus === 'paid')
    .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

  return {
    customer,
    totalBookings: appointments.length,
    totalSpend,
    appointments,
    payments,
  };
};

/**
 * Get Business Reports & Analytics
 */
export const getAdminAnalytics = async (range = '30d') => {
  const [appointments, payments, services, stylists] = await Promise.all([
    fetchAppointments(),
    fetchAllPaymentsAdmin(),
    fetchServicesAdmin(),
    fetchStylistsAdmin(),
  ]);

  // 1. Revenue by Payment Channel
  const paidPayments = payments.filter((p) => p.paymentStatus === 'paid');
  const revenueByMethod = {
    upi: 0,
    debit_card: 0,
    credit_card: 0,
    cash: 0,
  };

  paidPayments.forEach((p) => {
    const m = (p.paymentMethod || 'upi').toLowerCase();
    if (m.includes('upi')) revenueByMethod.upi += Number(p.amount) || 0;
    else if (m.includes('credit')) revenueByMethod.credit_card += Number(p.amount) || 0;
    else if (m.includes('debit') || m.includes('card')) revenueByMethod.debit_card += Number(p.amount) || 0;
    else if (m.includes('cash')) revenueByMethod.cash += Number(p.amount) || 0;
    else revenueByMethod.upi += Number(p.amount) || 0;
  });

  // 2. Category Distribution
  const categoryStats = {
    'Hair Studio': { count: 0, revenue: 0 },
    'Skin Studio': { count: 0, revenue: 0 },
    'Nail Studio': { count: 0, revenue: 0 },
    'Makeup Studio': { count: 0, revenue: 0 },
  };

  appointments.forEach((a) => {
    const cat = Object.keys(categoryStats).find((k) =>
      (a.category || '').toLowerCase().includes(k.toLowerCase().replace(' studio', ''))
    ) || 'Hair Studio';

    categoryStats[cat].count += 1;
    if (a.paymentStatus === 'paid') {
      const p = payments.find((x) => x.bookingReference === (a.bookingReference || a.booking_reference));
      categoryStats[cat].revenue += p ? (Number(p.amount) || 0) : 1000;
    }
  });

  // 3. Top Popular Services Ranking
  const servicePopularity = {};
  appointments.forEach((a) => {
    const sName = a.serviceName || a.service_name || 'Experience';
    if (!servicePopularity[sName]) {
      servicePopularity[sName] = { name: sName, category: a.category, bookings: 0, revenue: 0 };
    }
    servicePopularity[sName].bookings += 1;
    const p = payments.find((x) => x.bookingReference === (a.bookingReference || a.booking_reference) && x.paymentStatus === 'paid');
    if (p) {
      servicePopularity[sName].revenue += Number(p.amount) || 0;
    }
  });

  const popularServices = Object.values(servicePopularity)
    .sort((a, b) => b.bookings - a.bookings || b.revenue - a.revenue)
    .slice(0, 8);

  // 4. Stylist Performance
  const stylistPerf = stylists.map((s) => {
    const sApps = appointments.filter(
      (a) => Number(a.stylistId || a.stylist_id) === Number(s.id) || (a.stylistName || a.stylist_name) === s.name
    );
    const completed = sApps.filter((a) => a.status === 'completed').length;
    const rev = sApps.reduce((acc, a) => {
      const p = payments.find((x) => x.bookingReference === (a.bookingReference || a.booking_reference) && x.paymentStatus === 'paid');
      return acc + (p ? Number(p.amount) : 0);
    }, 0);

    return {
      id: s.id,
      name: s.name,
      category: s.category,
      title: s.title,
      totalAssigned: sApps.length,
      completed,
      revenueGenerated: rev,
      availability: s.is_available !== undefined ? s.is_available : true,
    };
  }).sort((a, b) => b.revenueGenerated - a.revenueGenerated);

  // 5. Daily Trend (Last 7 Days)
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

    const dayAppointments = appointments.filter((a) => (a.appointmentDate || a.appointment_date) === dayStr);
    const dayRevenue = paidPayments
      .filter((p) => (p.paidAt || p.createdAt || '').startsWith(dayStr))
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    last7Days.push({
      date: dayStr,
      label: dayName,
      appointments: dayAppointments.length,
      revenue: dayRevenue,
    });
  }

  return {
    totalRevenue: paidPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    totalBookings: appointments.length,
    revenueByMethod,
    categoryStats,
    popularServices,
    stylistPerformance: stylistPerf,
    dailyTrends: last7Days,
  };
};
