import { Router } from 'express';
import {
  createAppointment,
  getAllAppointments,
  getStylists,
  checkAvailability,
  getAppointmentByReference,
  updateAppointmentStatus,
} from '../controllers/appointmentController.js';

const router = Router();

// Specialized lookup endpoints
router.get('/stylists', getStylists);
router.get('/availability', checkAvailability);
router.get('/reference/:reference', getAppointmentByReference);

// Standard CRUD endpoints
router.post('/', createAppointment);
router.get('/', getAllAppointments);
router.patch('/:id/status', updateAppointmentStatus);

export default router;
