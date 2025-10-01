import { Router } from 'express';
import authRoutes from './auth.routes.js';
import usersRoutes from './users.routes.js';
import productsRoutes from './products.routes.js';
import cartsRoutes from './carts.routes.js';
import ticketsRoutes from './tickets.routes.js';
import recoveryRoutes from './recovery.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/products', productsRoutes);
router.use('/carts', cartsRoutes);
router.use('/tickets', ticketsRoutes);
router.use('/recovery', recoveryRoutes);

export default router;

