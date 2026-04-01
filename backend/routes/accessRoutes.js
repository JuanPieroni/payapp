import { Router } from 'express';
import { getAccess } from '../controllers/accessController.js';

const router = Router();

router.get('/access/:token', getAccess);

export default router;
