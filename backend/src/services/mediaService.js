import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import db from '../db/index.js';
import config from '../config.js';
import { probeMedia, generateThumbnail, ensureHls } from '../utils/ffmpeg.js';

function normalizeTitle(filePath) {
  return path.basename(filePath);
}

function getCacheKey(filePath) {
  return crypto.createHash('md5').update(filePath).digest('hex');
}

// Simple extension allow-list so the scanner ignores unrelated files.
const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.mkv',
  '.mov',
  '.avi',
  '.wmv',
  '.flv',
  '.webm',
  '.m4v',
]);

async function walkMedia(dir) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const resolved = path.resolve(dir, entry.name);
    if (entry.isDirectory()) {
      const nested = await walkMedia(resolved);
      files.push(...nested);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!VIDEO_EXTENSIONS.has(ext)) {
        continue;
      }
      files.push(resolved);
    }
  }
  return files;
}

export async function scanLibrary() {
  const files = await walkMedia(config.mediaPath);
  for (const file of files) {
    await indexFile(file);
  }
  // Remove entries for files that disappeared between scans.
  const stale = db.prepare('SELECT id, file_path FROM media_files').all();
  for (const entry of stale) {
    if (!files.includes(entry.file_path) && !fs.existsSync(entry.file_path)) {
      db.prepare('DELETE FROM media_files WHERE id = ?').run(entry.id);
    }
  }
  const total = db.prepare('SELECT COUNT(*) as count FROM media_files').get().count;
  return { total };
}

export async function indexFile(fullPath) {
  const stats = await fs.promises.stat(fullPath).catch((error) => {
    console.warn(`[scanner] Skipping ${fullPath}:`, error.message);
    return null;
  });
  if (!stats) {
    return null;
  }
  const metadata = await probeMedia(fullPath).catch((error) => {
    console.warn(`[scanner] Failed to probe ${fullPath}:`, error.message);
    return null;
  });
  const duration = metadata?.format?.duration ? Number(metadata.format.duration) : null;

  let thumbnailPath = null;
  if (duration) {
    const thumbDir = path.resolve(config.cachePath, 'thumbnails');
    await fs.promises.mkdir(thumbDir, { recursive: true });
    const thumbName = `${getCacheKey(fullPath)}.jpg`;
    const thumbFullPath = path.join(thumbDir, thumbName);
    if (!fs.existsSync(thumbFullPath)) {
      try {
        await generateThumbnail(fullPath, thumbFullPath, config.thumbnailWidth);
      } catch (error) {
        console.warn(`[scanner] Failed to generate thumbnail for ${fullPath}:`, error.message);
      }
    }
    if (fs.existsSync(thumbFullPath)) {
      thumbnailPath = thumbFullPath;
    }
  }

  const existing = db.prepare('SELECT id FROM media_files WHERE file_path = ?').get(fullPath);
  if (existing) {
    db.prepare(`
      UPDATE media_files SET
        title = ?,
        file_size = ?,
        duration = ?,
        thumbnail_path = ?,
        last_scanned_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(normalizeTitle(fullPath), stats.size, duration, thumbnailPath, existing.id);
    return existing.id;
  }
  const result = db.prepare(`
    INSERT INTO media_files(title, file_path, file_size, duration, thumbnail_path)
    VALUES(?, ?, ?, ?, ?)
  `).run(normalizeTitle(fullPath), fullPath, stats.size, duration, thumbnailPath);
  return result.lastInsertRowid;
}

export function listMedia({ search, minDuration, maxDuration } = {}) {
  const conditions = [];
  const params = {};
  if (search) {
    conditions.push('title LIKE :search');
    params.search = `%${search}%`;
  }
  if (minDuration != null) {
    conditions.push('duration >= :minDuration');
    params.minDuration = minDuration;
  }
  if (maxDuration != null) {
    conditions.push('duration <= :maxDuration');
    params.maxDuration = maxDuration;
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const stmt = db.prepare(`
    SELECT id, title, file_path AS filePath, file_size AS fileSize, duration, thumbnail_path AS thumbnailPath,
      datetime(created_at) AS createdAt, datetime(updated_at) AS updatedAt
    FROM media_files
    ${where}
    ORDER BY title ASC
  `);
  const items = stmt.all(params);
  return items.map((item) => ({
    ...item,
    thumbnailUrl: item.thumbnailPath ? `/api/media/${item.id}/thumbnail` : null,
  }));
}

export function getMediaById(id) {
  return db.prepare(`
    SELECT id, title, file_path AS filePath, file_size AS fileSize, duration, thumbnail_path AS thumbnailPath
    FROM media_files WHERE id = ?
  `).get(id);
}

export async function ensureHlsForMedia(media) {
  const cacheDir = path.join(config.cachePath, 'hls', String(media.id));
  await fs.promises.mkdir(cacheDir, { recursive: true });
  const playlistPath = path.join(cacheDir, 'index.m3u8');
  const exists = fs.existsSync(playlistPath);
  if (exists) {
    return { playlistPath, cacheDir, generated: false };
  }
  await ensureHls(media.filePath, cacheDir);
  return { playlistPath, cacheDir, generated: true };
}

export async function clearCache() {
  if (fs.existsSync(config.cachePath)) {
    await fs.promises.rm(config.cachePath, { recursive: true, force: true });
  }
  await fs.promises.mkdir(config.cachePath, { recursive: true });
  db.exec('UPDATE media_files SET thumbnail_path = NULL');
}

