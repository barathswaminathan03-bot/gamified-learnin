import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
const registration = z.object({ name: z.string().min(2).max(80), email: z.string().email(), password: z.string().min(8).max(72), grade: z.string().max(20).optional() });
const credentials = z.object({ email: z.string().email(), password: z.string().min(1) });
const safeUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role, grade: u.grade, xp: u.xp, level: u.level, streak: u.streak });
function setSession(res, user) { const token = jwt.sign({ sub: user._id, role: user.role }, env.jwtSecret, { expiresIn: '7d' }); res.cookie('learnquest_token', token, { httpOnly: true, secure: env.isProduction, sameSite: env.isProduction ? 'none' : 'lax', maxAge: 604800000 }); }
router.post('/register', async (req, res, next) => { try { const data = registration.parse(req.body); const exists = await User.exists({ email: data.email.toLowerCase() }); if (exists) return res.status(409).json({ message: 'An account already uses this email.' }); const user = await User.create({ ...data, email: data.email.toLowerCase(), passwordHash: await bcrypt.hash(data.password, 12), role: 'student' }); setSession(res, user); res.status(201).json({ user: safeUser(user) }); } catch (error) { next(error); } });
router.post('/login', async (req, res, next) => { try { const data = credentials.parse(req.body); const user = await User.findOne({ email: data.email.toLowerCase() }).select('+passwordHash'); if (!user || !(await user.verifyPassword(data.password))) return res.status(401).json({ message: 'Incorrect email or password.' }); setSession(res, user); res.json({ user: safeUser(user) }); } catch (error) { next(error); } });
router.post('/logout', (req, res) => { res.clearCookie('learnquest_token'); res.status(204).end(); });
router.get('/me', requireAuth, (req, res) => res.json({ user: safeUser(req.user) }));
export default router;
