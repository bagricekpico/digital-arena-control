import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { authenticateUser } from '../services/userService.js';
import { APP_CONFIG } from '../config.js';

const router = Router();

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4)
});

router.post('/login', (req, res) => {
  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const user = authenticateUser(parsed.data.email, parsed.data.password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, APP_CONFIG.accessTokenSecret, {
    expiresIn: '7d'
  });

  res
    .cookie('access_token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    })
    .json({ token, user: { id: user.id, email: user.email } });
});

router.post('/logout', (_req, res) => {
  res.clearCookie('access_token').status(204).end();
});

router.get('/me', (req, res) => {
  const token = req.cookies.access_token || (req.headers.authorization?.split(' ')[1] ?? null);
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  try {
    const payload = jwt.verify(token, APP_CONFIG.accessTokenSecret);
    res.json({ user: payload });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
