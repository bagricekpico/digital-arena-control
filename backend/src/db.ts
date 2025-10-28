import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';

const DB_PATH = process.env.SQLITE_PATH ? path.resolve(process.env.SQLITE_PATH) : path.resolve('data', 'media.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export type MediaRecord = {
  id: number;
  relativePath: string;
  filename: string;
  size: number;
  duration: number;
  createdAt: string;
  updatedAt: string;
  thumbnailPath: string | null;
  lastScannedAt: string | null;
};

export type UserRecord = {
  id: number;
  email: string;
  passwordHash: string;
  createdAt: string;
};
