import cookieParser from 'cookie-parser';
import config from '../config.js';
import { verifyToken } from '../services/authService.js';

// Guard routes behind a short-lived JWT stored in an HTTP-only cookie. For
// local development we also accept a Bearer token header so CLI tooling can
// reuse the same authentication flow.

export function authMiddleware(req, res, next) {
  const token = req.cookies?.access_token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  req.user = payload;
  return next();
}

export const useCookieParser = cookieParser(config.accessTokenSecret);
