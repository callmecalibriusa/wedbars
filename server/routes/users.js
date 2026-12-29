import { Router } from 'express';
import User from '../models/User.js';
import requireAuth from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);
router.get('/me', async (req, res) => {
  const user = await User.findById(req.userId).select('-passwordHash');
  user ? res.json(user) : res.status(401).json({ error: 'Foydalanuvchi topilmadi' });
});
router.patch('/me', async (req, res) => {
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim() || name.length > 50) return res.status(400).json({ error: 'Ism noto‘g‘ri' });
  res.json(await User.findByIdAndUpdate(req.userId, { name: name.trim() }, { new: true }).select('-passwordHash'));
});
router.delete('/me', async (req, res) => {
  await User.findByIdAndDelete(req.userId);
  res.status(204).end();
});
export default router;
