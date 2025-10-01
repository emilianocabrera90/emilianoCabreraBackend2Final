import UsersRepository from '../repositories/users.repository.js';
import transporter from '../config/mailer.config.js';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const usersRepo = new UsersRepository();
const JWT_SECRET = process.env.JWT_SECRET;

// Simulamos un "almacenamiento temporal" de tokens (en producción usar DB)
const recoveryTokens = new Map(); // key = token, value = { userId, expires }

export const requestRecovery = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email requerido' });

  const user = await usersRepo.getByEmail(email);
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

  const token = crypto.randomBytes(32).toString('hex');
  const expires = Date.now() + 60 * 60 * 1000; // 1 hora
  recoveryTokens.set(token, { userId: user._id, expires });

  const resetLink = `${process.env.BASE_URL}/recovery/reset?token=${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: 'Restablecer contraseña',
    html: `<p>Click <a href="${resetLink}">aquí</a> para restablecer tu contraseña. Expira en 1 hora.</p>`
  });

  res.json({ message: 'Correo enviado con instrucciones' });
};

export const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) return res.status(400).json({ message: 'Token y nueva contraseña requeridos' });

  const data = recoveryTokens.get(token);
  if (!data) return res.status(400).json({ message: 'Token inválido' });

  if (Date.now() > data.expires) {
    recoveryTokens.delete(token);
    return res.status(400).json({ message: 'Token expirado' });
  }

  const user = await usersRepo.getById(data.userId);
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

  // Evitar que la nueva contraseña sea igual a la anterior
  if (user.password === newPassword) {
    return res.status(400).json({ message: 'La nueva contraseña debe ser distinta a la anterior' });
  }

  await usersRepo.update(user._id, { password: newPassword });
  recoveryTokens.delete(token);

  res.json({ message: 'Contraseña actualizada correctamente' });
};

