import { Router } from 'express';
import passport from 'passport';
import UserDTO from '../dtos/user.dto.js';
import { authorize } from '../middlewares/authorization.middleware.js';

const router = Router();

// Endpoint seguro /current
router.get(
  '/current',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    const userDto = new UserDTO(req.user);
    res.json(userDto);
  }
);

// Ejemplo de ruta protegida solo para admin
router.post(
  '/create-product',
  passport.authenticate('jwt', { session: false }),
  authorize('admin'),
  (req, res) => {
    res.send('Solo admin puede crear productos');
  }
);

// Ejemplo de ruta protegida solo para user
router.post(
  '/add-to-cart',
  passport.authenticate('jwt', { session: false }),
  authorize('user'),
  (req, res) => {
    res.send('Solo usuarios pueden agregar productos al carrito');
  }
);

export default router;
