import * as adminService from '../services/adminService.js';
import * as salonService from '../services/salonService.js';
import * as appointmentService from '../services/appointmentService.js';
import * as paymentService from '../services/paymentService.js';

/**
 * Admin Login
 * POST /api/admin/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await adminService.authenticateAdmin({ email, password });
    res.status(200).json({
      success: true,
      message: 'Welcome to ROOTS STUDIEOZ Atelier Console',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get Current Admin Profile
 * GET /api/admin/me
 */
export const getAdminProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.admin,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Real-time Dashboard Overview
 * GET /api/admin/dashboard
 */
export const getDashboardStats = async (req, res, next) => {
  try {
    const stats = await adminService.getAdminDashboardStats();
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Appointments Master Ledger
 * GET /api/admin/appointments
 */
export const getAppointments = async (req, res, next) => {
  try {
    const appointments = await adminService.getAdminAppointments(req.query);
    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Appointment Status
 * PUT /api/admin/appointments/:reference/status
 */
export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { reference } = req.params;
    const { status, notes } = req.body;
    const updated = await adminService.updateAppointmentStatusAdmin(reference, { status, notes });
    res.status(200).json({
      success: true,
      message: `Appointment ${reference} status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Customers Directory
 * GET /api/admin/customers
 */
export const getCustomers = async (req, res, next) => {
  try {
    const customers = await adminService.getAdminCustomers(req.query.search);
    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Customer Details & History
 * GET /api/admin/customers/:id
 */
export const getCustomerDetails = async (req, res, next) => {
  try {
    const details = await adminService.getAdminCustomerDetails(req.params.id);
    res.status(200).json({
      success: true,
      data: details,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Services Management
 * GET /api/admin/services
 */
export const getServices = async (req, res, next) => {
  try {
    const services = await salonService.fetchServicesAdmin(req.query);
    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create New Service
 * POST /api/admin/services
 */
export const createService = async (req, res, next) => {
  try {
    const newService = await salonService.addService(req.body);
    res.status(201).json({
      success: true,
      message: 'New saloon service created successfully',
      data: newService,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Service
 * PUT /api/admin/services/:id
 */
export const updateService = async (req, res, next) => {
  try {
    const updated = await salonService.updateService(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Service details updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Toggle Service Active Status
 * PATCH /api/admin/services/:id/toggle
 */
export const toggleServiceStatus = async (req, res, next) => {
  try {
    const result = await salonService.toggleServiceStatus(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Service status toggled successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Soft Delete / Safe Deactivate Service
 * DELETE /api/admin/services/:id
 */
export const deleteService = async (req, res, next) => {
  try {
    const result = await salonService.deleteServiceSafe(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/**
 * Stylists Roster Management
 * GET /api/admin/stylists
 */
export const getStylists = async (req, res, next) => {
  try {
    const stylists = await appointmentService.fetchStylistsAdmin();
    res.status(200).json({
      success: true,
      count: stylists.length,
      data: stylists,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add New Stylist
 * POST /api/admin/stylists
 */
export const createStylist = async (req, res, next) => {
  try {
    const newStylist = await appointmentService.addStylistAdmin(req.body);
    res.status(201).json({
      success: true,
      message: 'New studio specialist added to roster',
      data: newStylist,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Stylist
 * PUT /api/admin/stylists/:id
 */
export const updateStylist = async (req, res, next) => {
  try {
    const updated = await appointmentService.updateStylistAdmin(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Stylist profile updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Toggle Stylist Availability
 * PATCH /api/admin/stylists/:id/availability
 */
export const toggleStylistAvailability = async (req, res, next) => {
  try {
    const result = await appointmentService.toggleStylistAvailabilityAdmin(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Stylist availability updated',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Payments & Revenue Ledger
 * GET /api/admin/payments
 */
export const getPayments = async (req, res, next) => {
  try {
    const payments = await paymentService.fetchAllPaymentsAdmin(req.query);
    const paid = payments.filter((p) => p.paymentStatus === 'paid');
    const totalRevenue = paid.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const onlineRevenue = paid
      .filter((p) => p.paymentMethod !== 'cash')
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const cashRevenue = paid
      .filter((p) => p.paymentMethod === 'cash')
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    res.status(200).json({
      success: true,
      count: payments.length,
      summary: {
        totalRevenue,
        onlineRevenue,
        cashRevenue,
        paidCount: paid.length,
        pendingCount: payments.filter((p) => p.paymentStatus === 'pending').length,
      },
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Analytics & Reports
 * GET /api/admin/analytics
 */
export const getAnalytics = async (req, res, next) => {
  try {
    const data = await adminService.getAdminAnalytics(req.query.range || '30d');
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};
