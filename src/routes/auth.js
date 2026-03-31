import { Router } from 'express';
import db from '../db.js';
import { hashPassword, verifyPassword } from '../utils/crypto.js';
import { validate, registerSchema, loginSchema } from '../middleware/validate.js';
import jwt from 'jsonwebtoken';

const router = Router();

router.post('/register', validate(registerSchema), async (req, res) => {
  const { email, password, name } = req.body;
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const hash = await hashPassword(password);
  db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)').run(email, hash, name);
  return res.status(201).json({ message: 'User created successfully' });
});

router.post('/login', validate(loginSchema), async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return res.json({ token, expiresIn: process.env.JWT_EXPIRES_IN });
});

export default router;