import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.learnquest_token;
    if (!token) return res.status(401).json({ message: 'Sign in to continue.' });
    const { sub } = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(sub);
    if (!user) return res.status(401).json({ message: 'Your session is no longer valid.' });
    req.user = user; next();
  } catch { return res.status(401).json({ message: 'Your session is no longer valid.' }); }
}
export const authorize = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'You do not have access to this area.' });
