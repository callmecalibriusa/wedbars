import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const sign = (user) => ({ token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' }) });
const isText = (v) => typeof v === 'string' && v.trim() !== '';

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every(isText) || !email.includes('@') || name.length > 50 || password.length < 8 || password.length > 72)
    return res.status(400).json({ error: 'Ism, email va kamida 8 belgili parol kiriting' });
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json(sign(user));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = isText(email) && await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !isText(password) || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ error: 'Email yoki parol noto‘g‘ri' });
  res.json(sign(user));
});
export default router;
