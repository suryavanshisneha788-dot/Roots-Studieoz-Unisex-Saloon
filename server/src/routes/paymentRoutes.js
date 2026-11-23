import { Router } from 'express';
import {
  getServicePrice,
  createOrder,
  verifyPayment,
  getPaymentReceipt,
} from '../controllers/paymentController.js';

const router = Router();

router.get('/price/:serviceName', getServicePrice);
router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);
router.get('/receipt/:transactionReference', getPaymentReceipt);

export default router;
