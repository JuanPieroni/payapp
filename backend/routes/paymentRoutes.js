import { Router } from 'express';
import { initPayment, handleWebhook } from '../controllers/paymentController.js';

const router = Router();

router.post('/create-payment', initPayment);
router.post('/webhook', handleWebhook);

export default router;
