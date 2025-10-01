import { Router } from 'express';
import { testTickets } from '../controllers/tickets.controller.js';

const router = Router();

router.get('/test', testTickets);

export default router;

