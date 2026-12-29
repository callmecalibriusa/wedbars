import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import path from 'node:path';
import { rateLimit } from 'express-rate-limit';
import auth from './routes/auth.js';
import users from './routes/users.js';
import courses from './routes/courses.js';

const { PORT = 3000, MONGO_URI, JWT_SECRET } = process.env;
if (!MONGO_URI || !JWT_SECRET) throw new Error('.env faylida MONGO_URI va JWT_SECRET kerak');

const app = express();
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY)); // hosting proksisi uchun
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(import.meta.dirname, '../public')));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }), auth);
app.use('/api/users', users);
app.use('/api/courses', courses);
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ error: 'Bu email band' });
  console.error(err);
  res.status(err.status || 500).json({ error: 'Server xatosi' });
});

await mongoose.connect(MONGO_URI);
app.listen(PORT, () => console.log('http://localhost:' + PORT));
