import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import db from '../db/index.js';
import config from '../config.js';

function verifyPassword(password, hash, salt) {
  const candidate = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(candidate, 'hex'), Buffer.from(hash, 'hex'));
}

export function authenticate(username, password) {
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) {
    return null;
  }
  if (!verifyPassword(password, user.password_hash, user.salt)) {
    return null;
  }
  const payload = { sub: user.id, username: user.username };
  const token = jwt.sign(payload, config.accessTokenSecret, { expiresIn: config.accessTokenExpires });
  return { token, user: payload };
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, config.accessTokenSecret);
  } catch {
    return null;
  }
}
