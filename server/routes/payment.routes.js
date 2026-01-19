import express from 'express';
import { auth } from '../middleware/auth.js';
import PaymentController from '../controllers/payment.js';

const router = express.Router();

// Initiate PayFast payment from cart (auth)
router.post('/payment/payfast/initiate', auth, PaymentController.payfastInitiate);

// PayFast notify URL (no auth)
router.post('/payment/payfast/notify', express.urlencoded({ extended: false }), PaymentController.payfastNotify);

export default router;
