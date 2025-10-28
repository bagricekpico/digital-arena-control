import Database from 'better-sqlite3';
import crypto from 'node:crypto';
import config from '../config.js';

const db = new Database(config.dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const migrations = [
  {
    id: '001_create_tables',
    up: `
      CREATE TABLE IF NOT EXISTS migrations (
        id TEXT PRIMARY KEY,
        applied_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS media_files (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        file_path TEXT UNIQUE NOT NULL,
        file_size INTEGER NOT NULL,
        duration REAL,
        thumbnail_path TEXT,
        last_scanned_at TEXT DEFAULT CURRENT_TIMESTAMP,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_media_files_title ON media_files(title);
    `,
  },
];

function applyMigration(migration) {
  const exists = db.prepare('SELECT 1 FROM migrations WHERE id = ?').get(migration.id);
  if (exists) {
    return;
  }
  db.exec('BEGIN');
  try {
    db.exec(migration.up);
    db.prepare('INSERT INTO migrations(id, applied_at) VALUES(?, ?)').run(
      migration.id,
      new Date().toISOString(),
    );
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

for (const migration of migrations) {
  applyMigration(migration);
}

const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
if (userCount === 0) {
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = crypto.pbkdf2Sync(config.adminPassword, salt, 100000, 64, 'sha512').toString('hex');
  db.prepare('INSERT INTO users(username, password_hash, salt) VALUES(?, ?, ?)').run(
    config.adminUser,
    passwordHash,
    salt,
  );
  console.log(`[db] Seeded admin user ${config.adminUser}`);
}

export default db;
