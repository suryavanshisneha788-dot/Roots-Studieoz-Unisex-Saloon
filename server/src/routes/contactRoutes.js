import { Router } from 'express';
import {
  submitInquiry,
  getAllInquiries,
} from '../controllers/contactController.js';

const router = Router();

router.post('/', submitInquiry);
router.get('/', getAllInquiries);

export default router;
