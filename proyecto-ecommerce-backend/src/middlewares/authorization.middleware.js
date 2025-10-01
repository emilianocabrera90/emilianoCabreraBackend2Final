export const authorize = (roles = []) => {
  // roles puede ser un string o un array de roles
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    const user = req.user; // req.user viene de passport JWT
    if (!user) return res.status(401).json({ message: 'No autorizado' });

    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: 'Acceso denegado, rol insuficiente' });
    }

    next();
  };
};
