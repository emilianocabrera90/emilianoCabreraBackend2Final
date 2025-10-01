import { Router } from 'express';
import { requestRecovery, resetPassword } from '../controllers/recovery.controller.js';

const router = Router();

// Solicitar recuperación de contraseña
router.post('/request', requestRecovery);

// Resetear contraseña con token
router.post('/reset', resetPassword);

export default router;


