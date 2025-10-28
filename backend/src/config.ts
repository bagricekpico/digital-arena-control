import path from 'node:path';
import { config as loadEnv } from 'dotenv';

loadEnv();

const requiredEnv = ['MEDIA_ROOT', 'CACHE_ROOT', 'ACCESS_TOKEN', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'] as const;

for (const key of requiredEnv) {
  if (!process.env[key] || process.env[key] === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const APP_CONFIG = {
  port: parseInt(process.env.PORT ?? '4000', 10),
  mediaRoot: path.resolve(process.env.MEDIA_ROOT!),
  cacheRoot: path.resolve(process.env.CACHE_ROOT!),
  accessTokenSecret: process.env.ACCESS_TOKEN!,
  admin: {
    email: process.env.ADMIN_EMAIL!,
    password: process.env.ADMIN_PASSWORD!
  },
  nodeEnv: process.env.NODE_ENV ?? 'development'
};

export const SERVER_BIND_HOST = process.env.BIND_HOST ?? '127.0.0.1';
