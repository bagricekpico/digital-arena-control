import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { db } from '../db.js';
import { APP_CONFIG } from '../config.js';
import { ensureThumbnail } from './ffmpegService.js';

const SUPPORTED_EXTENSIONS = new Set(['.mp4', '.mkv', '.mov', '.avi', '.m4v']);

const getDuration = (filePath: string) => {
  const result = spawnSync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'default=noprint_wrappers=1:nokey=1',
    filePath
  ]);
  if (result.status !== 0 || !result.stdout) {
    throw new Error(`ffprobe failed for ${filePath}: ${result.stderr}`);
  }
  return Number(result.stdout.toString().trim());
};

export const scanLibrary = async () => {
  const mediaRoot = APP_CONFIG.mediaRoot;
  if (!fs.existsSync(mediaRoot)) {
    throw new Error(`Media root does not exist: ${mediaRoot}`);
  }
  const records: Array<{ relativePath: string; filename: string; size: number; duration: number }> = [];

  const walk = async (dir: string) => {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
        continue;
      }
      const ext = path.extname(entry.name).toLowerCase();
      if (!SUPPORTED_EXTENSIONS.has(ext)) continue;
      const stats = await fs.promises.stat(fullPath);
      const relativePath = path.relative(mediaRoot, fullPath);
      const duration = getDuration(fullPath);
      records.push({
        relativePath,
        filename: entry.name,
        size: stats.size,
        duration
      });
    }
  };

  await walk(mediaRoot);

  const insert = db.prepare(
    `INSERT INTO media (relative_path, filename, size, duration, thumbnail_path, last_scanned_at)
     VALUES (@relativePath, @filename, @size, @duration, @thumbnailPath, datetime('now'))
     ON CONFLICT(relative_path) DO UPDATE SET
       size = excluded.size,
       duration = excluded.duration,
       filename = excluded.filename,
       updated_at = datetime('now'),
       last_scanned_at = datetime('now')`
  );

  const thumbnailDir = path.join(APP_CONFIG.cacheRoot, 'thumbnails');

  for (const media of records) {
    const absolutePath = path.join(mediaRoot, media.relativePath);
    const thumbPath = path.join(thumbnailDir, `${media.relativePath}.jpg`);
    const normalizedThumbPath = thumbPath.replace(/\\/g, '/');
    await ensureThumbnail(absolutePath, thumbPath);
    insert.run({
      ...media,
      thumbnailPath: normalizedThumbPath
    });
  }

  return records.length;
};
