import { Router } from 'express';
import appointmentRoutes from './appointmentRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import contactRoutes from './contactRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import customerRoutes from './customerRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

// Health Check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ROOTS STUDIEOZ API is healthy and operational',
    timestamp: new Date().toISOString(),
  });
});

// Resource Routers
router.use('/appointments', appointmentRoutes);
router.use('/services', serviceRoutes);
router.use('/contact', contactRoutes);
router.use('/payments', paymentRoutes);
router.use('/customer', customerRoutes);
router.use('/auth', customerRoutes);
router.use('/admin', adminRoutes);

export default router;
