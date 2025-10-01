import UsersRepository from '../repositories/users.repository.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const usersRepo = new UsersRepository();
const JWT_SECRET = process.env.JWT_SECRET;

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await usersRepo.getByEmail(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({ token });
};

