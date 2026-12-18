import { Router } from 'express'; import { requireAuth, authorize } from '../middleware/auth.js';
const router = Router();
router.get('/student', requireAuth, authorize('student'), (req, res) => res.json({ user: req.user, dailyMission: { title: 'Complete a lesson', progress: 0, target: 1, xp: 20 }, activity: [] }));
router.get('/teacher', requireAuth, authorize('teacher'), (req, res) => res.json({ overview: { classes: 0, students: 0, needsSupport: 0 }, activity: [] }));
router.get('/admin', requireAuth, authorize('admin'), (req, res) => res.json({ overview: { users: 0, schools: 0, courses: 0 }, activity: [] }));
export default router;
