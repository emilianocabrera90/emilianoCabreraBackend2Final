import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorization.middleware.js';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/products.controller.js';



const router = Router();

// Listado público
router.get('/', getProducts);

// Crear producto (solo admin)
router.post(
  '/',
  passport.authenticate('jwt', { session: false }),
  authorize('admin'),
  createProduct
);

// Actualizar producto (solo admin)
router.put(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  authorize('admin'),
  updateProduct
);

// Eliminar producto (solo admin)
router.delete(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  authorize('admin'),
  deleteProduct
);

export default router;

