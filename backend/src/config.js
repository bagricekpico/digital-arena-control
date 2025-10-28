import path from 'node:path';
import fs from 'node:fs';
import dotenv from 'dotenv';

const envPath = process.env.ENV_PATH || path.resolve(process.cwd(), '..', '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const required = ['ACCESS_TOKEN_SECRET', 'MEDIA_LIBRARY_PATH', 'CACHE_PATH'];

for (const key of required) {
  if (!process.env[key]) {
    console.warn(`[config] Missing ${key} in environment; using placeholder defaults for local dev.`);
  }
}

function parseDurationToMs(value, fallbackHours) {
  if (!value) {
    return fallbackHours * 60 * 60 * 1000;
  }
  const match = /^([0-9]+)(ms|s|m|h|d)?$/i.exec(value.trim());
  if (!match) {
    return fallbackHours * 60 * 60 * 1000;
  }
  const amount = Number(match[1]);
  const unit = (match[2] || 'ms').toLowerCase();
  switch (unit) {
    case 'ms':
      return amount;
    case 's':
      return amount * 1000;
    case 'm':
      return amount * 60 * 1000;
    case 'h':
      return amount * 60 * 60 * 1000;
    case 'd':
      return amount * 24 * 60 * 60 * 1000;
    default:
      return fallbackHours * 60 * 60 * 1000;
  }
}

export const config = {
  env: process.env.NODE_ENV || 'production',
  port: parseInt(process.env.PORT || '4000', 10),
  host: process.env.HOST || '127.0.0.1',
  mediaPath: process.env.MEDIA_LIBRARY_PATH || path.resolve(process.cwd(), '..', 'media'),
  cachePath: process.env.CACHE_PATH || path.resolve(process.cwd(), '..', 'cache'),
  thumbnailWidth: parseInt(process.env.THUMB_WIDTH || '320', 10),
  dbPath: process.env.DATABASE_PATH || path.resolve(process.cwd(), 'data', 'media.db'),
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET || 'change-me',
  accessTokenExpires: process.env.ACCESS_TOKEN_EXPIRES || '12h',
  accessTokenMaxAgeMs: parseDurationToMs(process.env.ACCESS_TOKEN_EXPIRES, 12),
  adminUser: process.env.ADMIN_USER || 'admin',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
};

fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });
fs.mkdirSync(config.mediaPath, { recursive: true });
fs.mkdirSync(config.cachePath, { recursive: true });

export default config;
