import { Router } from 'express';
import {
  register,
  login,
  getProfile,
  updateProfile,
  getDashboardSummary,
  getAppointments,
  cancelAppointment,
  getPayments,
} from '../controllers/customerController.js';
import { requireCustomerAuth } from '../middlewares/authMiddleware.js';

const router = Router();

// Public Authentication endpoints
router.post('/register', register);
router.post('/login', login);

// Protected Customer Dashboard & Management endpoints
router.use(requireCustomerAuth);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/dashboard', getDashboardSummary);
router.get('/appointments', getAppointments);
router.post('/appointments/:bookingReference/cancel', cancelAppointment);
router.get('/payments', getPayments);

export default router;
