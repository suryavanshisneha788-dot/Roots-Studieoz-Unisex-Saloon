import { Router } from 'express';
import { requireAdminAuth } from '../middlewares/authMiddleware.js';
import {
  login,
  getAdminProfile,
  getDashboardStats,
  getAppointments,
  updateAppointmentStatus,
  getCustomers,
  getCustomerDetails,
  getServices,
  createService,
  updateService,
  toggleServiceStatus,
  deleteService,
  getStylists,
  createStylist,
  updateStylist,
  toggleStylistAvailability,
  getPayments,
  getAnalytics,
} from '../controllers/adminController.js';

const router = Router();

// Public Admin Login
router.post('/login', login);

// Protected Admin Console Endpoints (Strictly require role === 'admin')
router.use(requireAdminAuth);

router.get('/me', getAdminProfile);
router.get('/dashboard', getDashboardStats);

// Appointments
router.get('/appointments', getAppointments);
router.put('/appointments/:reference/status', updateAppointmentStatus);

// Customers
router.get('/customers', getCustomers);
router.get('/customers/:id', getCustomerDetails);

// Services
router.get('/services', getServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.patch('/services/:id/toggle', toggleServiceStatus);
router.delete('/services/:id', deleteService);

// Stylists
router.get('/stylists', getStylists);
router.post('/stylists', createStylist);
router.put('/stylists/:id', updateStylist);
router.patch('/stylists/:id/availability', toggleStylistAvailability);

// Payments & Financials
router.get('/payments', getPayments);

// Reports & Business Analytics
router.get('/analytics', getAnalytics);

export default router;
