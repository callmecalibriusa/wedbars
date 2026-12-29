import { Router } from 'express';
import courses from '../data/courses.js';
import User from '../models/User.js';
import requireAuth from '../middleware/auth.js';

const router = Router();
// To‘g‘ri javoblar brauzerga yuborilmaydi
router.get('/', (req, res) => res.json(courses.map((c) => ({
  ...c, quiz: c.quiz.map(([question, options]) => ({ question, options })),
}))));

router.post('/:id/quiz', requireAuth, async (req, res) => {
  const course = courses.find((c) => c.id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Dars topilmadi' });
  const answers = req.body?.answers;
  const score = course.quiz.filter(([, , right], i) => answers?.[i] === right).length;
  const passed = score === course.quiz.length;
  if (passed) await User.findByIdAndUpdate(req.userId, { $addToSet: { completed: course.id } });
  res.json({ score, total: course.quiz.length, passed });
});
export default router;
