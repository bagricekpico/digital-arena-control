#!/usr/bin/env node
import { APP_CONFIG } from './config.js';
import { scanLibrary } from './services/mediaScanner.js';
import { clearHlsCache } from './services/ffmpegService.js';
import { db } from './db.js';
import './scripts/runMigrations.js';
import { ensureAdminUser } from './services/userService.js';

const command = process.argv[2];

void APP_CONFIG; // Ensures configuration is loaded before commands execute
ensureAdminUser();

const commands: Record<string, () => Promise<void> | void> = {
  async scan() {
    const count = await scanLibrary();
    console.log(`Indexed ${count} media files.`);
  },
  async reindex() {
    db.prepare('DELETE FROM media').run();
    const count = await scanLibrary();
    console.log(`Reindexed ${count} media files.`);
  },
  async 'clear-cache'() {
    await clearHlsCache();
    console.log('Cleared HLS cache.');
  }
};

if (!command || !(command in commands)) {
  console.log('Usage: npm run cli -- <scan|reindex|clear-cache>');
  process.exit(1);
}

const fn = commands[command];
await fn();
