import crypto from 'node:crypto';
import { db } from '../db.js';
import { APP_CONFIG } from '../config.js';

const hashPassword = (password: string) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.pbkdf2Sync(password, salt, 310000, 32, 'sha256');
  return `${salt}:${derived.toString('hex')}`;
};

const verifyPassword = (password: string, storedHash: string) => {
  const [salt, hashed] = storedHash.split(':');
  const derived = crypto.pbkdf2Sync(password, salt, 310000, 32, 'sha256');
  return crypto.timingSafeEqual(Buffer.from(hashed, 'hex'), derived);
};

export const ensureAdminUser = () => {
  const existing = db
    .prepare('SELECT id, email FROM users WHERE email = ?')
    .get(APP_CONFIG.admin.email) as { id: number; email: string } | undefined;

  if (existing) {
    return existing;
  }

  const passwordHash = hashPassword(APP_CONFIG.admin.password);
  const result = db
    .prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)')
    .run(APP_CONFIG.admin.email, passwordHash);

  return { id: Number(result.lastInsertRowid), email: APP_CONFIG.admin.email };
};

export const authenticateUser = (email: string, password: string) => {
  const user = db
    .prepare('SELECT id, email, password_hash as passwordHash FROM users WHERE email = ?')
    .get(email) as { id: number; email: string; passwordHash: string } | undefined;

  if (!user) return null;
  return verifyPassword(password, user.passwordHash) ? { id: user.id, email: user.email } : null;
};
