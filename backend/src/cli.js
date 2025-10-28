#!/usr/bin/env node
import { scanLibrary, clearCache } from './services/mediaService.js';
import { bootstrap } from './app.js';

async function main() {
  const command = process.argv[2];
  await bootstrap({ scanOnStart: false });
  if (command === 'scan' || command === 'reindex') {
    const result = await scanLibrary();
    console.log(`Indexed media files: ${result.total}`);
  } else if (command === 'clear-cache') {
    await clearCache();
    console.log('Cleared cache directory');
  } else {
    console.log('Usage: node src/cli.js [scan|reindex|clear-cache]');
  }
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
