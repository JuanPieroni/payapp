import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import User from '../models/User.js';
import { sendVerificationEmail } from '../services/emailService.js';

const setTokenCookie = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000 });
};

export const register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email y contraseña requeridos' });

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'El email ya está registrado' });

    const hashed = await bcrypt.hash(password, 10);
    const verifyToken = randomUUID();
    await User.create({ email, password: hashed, verifyToken });
    await sendVerificationEmail(email, verifyToken);

    res.json({ message: 'Revisá tu email para verificar tu cuenta' });
  } catch {
    res.status(500).json({ error: 'Error al registrar' });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { verifyToken: req.params.token },
      { verified: true, verifyToken: null },
      { new: true }
    );
    if (!user) return res.status(400).json({ error: 'Token inválido' });
    setTokenCookie(res, user._id);
    res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
  } catch {
    res.status(500).json({ error: 'Error al verificar' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !user.password) return res.status(401).json({ error: 'Credenciales inválidas' });
    if (!user.verified) return res.status(403).json({ error: 'Verificá tu email primero' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Credenciales inválidas' });

    setTokenCookie(res, user._id);
    res.json({ email: user.email });
  } catch {
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
};

export const logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Sesión cerrada' });
};

export const me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('email verified');
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Error' });
  }
};
