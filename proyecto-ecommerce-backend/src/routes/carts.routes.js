import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorization.middleware.js';
import { purchaseCart, addToCart } from '../controllers/carts.controller.js';

const router = Router();

// 🛒 Agregar producto al carrito (solo usuarios)
router.post(
  '/add',
  passport.authenticate('jwt', { session: false }),
  authorize('user'),
  addToCart
);

// 💳 Comprar carrito (solo usuarios)
router.post(
  '/purchase',
  passport.authenticate('jwt', { session: false }),
  authorize('user'),
  purchaseCart
);

export default router;



