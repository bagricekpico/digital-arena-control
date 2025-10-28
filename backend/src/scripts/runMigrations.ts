import fs from 'node:fs';
import path from 'node:path';
import { db } from '../db.js';
import '../config.js';

const migrationsDir = path.resolve('src', 'migrations');

const ensureMigrationsTable = () => {
  db.prepare(
    `CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL UNIQUE,
      executed_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`
  ).run();
};

const run = () => {
  ensureMigrationsTable();
  const files = fs.readdirSync(migrationsDir).filter((file) => file.endsWith('.sql')).sort();

  const applied = new Set(
    db
      .prepare('SELECT filename FROM migrations ORDER BY filename ASC')
      .all()
      .map((row: { filename: string }) => row.filename)
  );

  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
    db.exec('BEGIN');
    try {
      db.exec(sql);
      db.prepare('INSERT INTO migrations (filename) VALUES (?)').run(file);
      db.exec('COMMIT');
      console.log(`Applied migration ${file}`);
    } catch (error) {
      db.exec('ROLLBACK');
      console.error(`Failed migration ${file}`, error);
      process.exitCode = 1;
      break;
    }
  }
};

run();
