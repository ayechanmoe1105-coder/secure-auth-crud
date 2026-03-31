import { Router } from 'express';
import db from '../db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/:id', authenticate, (req, res) => {
  if (req.user.id !== Number(req.params.id)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  const user = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json(user);
});

router.put('/:id', authenticate, (req, res) => {
  if (req.user.id !== Number(req.params.id)) return res.status(403).json({ error: 'Access denied' });
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.length < 2 || name.length > 50) {
    return res.status(400).json({ error: 'Invalid name' });
  }
  db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, req.params.id);
  return res.json({ message: 'Profile updated' });
});

export default router;