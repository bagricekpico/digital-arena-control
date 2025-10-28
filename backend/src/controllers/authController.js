import config from '../config.js';
import { authenticate, verifyToken } from '../services/authService.js';

export function login(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  const result = authenticate(username, password);
  if (!result) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.cookie('access_token', result.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.env === 'production',
    maxAge: config.accessTokenMaxAgeMs,
  });
  return res.json({ token: result.token, user: result.user });
}

export function me(req, res) {
  const token = req.cookies?.access_token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  return res.json({ user: payload });
}

export function logout(req, res) {
  res.clearCookie('access_token', {
    sameSite: 'lax',
    secure: config.env === 'production',
  });
  return res.status(204).send();
}
