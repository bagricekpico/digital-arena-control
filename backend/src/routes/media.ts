import path from 'node:path';
import fs from 'node:fs';
import { Router } from 'express';
import { db } from '../db.js';
import { APP_CONFIG } from '../config.js';
import { ensureHlsManifest, getJob } from '../services/ffmpegService.js';
import { AuthenticatedRequest, requireAuth } from '../utils/authMiddleware.js';
import { z } from 'zod';

type DBMediaRow = {
  id: number;
  filename: string;
  duration: number;
  size: number;
  thumbnailPath: string | null;
  relativePath: string;
};

const router = Router();

router.use(requireAuth);

const querySchema = z.object({
  search: z.string().optional(),
  minDuration: z.coerce.number().optional(),
  maxDuration: z.coerce.number().optional()
});

router.get('/', (req, res) => {
  const parseResult = querySchema.safeParse(req.query);
  if (!parseResult.success) {
    return res.status(400).json({ error: 'Invalid filters' });
  }

  const { search, minDuration, maxDuration } = parseResult.data;

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (search) {
    conditions.push('filename LIKE ?');
    params.push(`%${search}%`);
  }
  if (typeof minDuration === 'number' && !Number.isNaN(minDuration)) {
    conditions.push('duration >= ?');
    params.push(minDuration);
  }
  if (typeof maxDuration === 'number' && !Number.isNaN(maxDuration)) {
    conditions.push('duration <= ?');
    params.push(maxDuration);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const rows = db
    .prepare<unknown[], DBMediaRow>(
      `SELECT id, filename, duration, size, thumbnail_path as thumbnailPath, relative_path as relativePath
       FROM media
       ${whereClause}
       ORDER BY filename ASC`
    )
    .all(...params);

  const items = rows.map((row) => ({
    ...row,
    thumbnailPath: row.thumbnailPath ? `/api/media/${row.id}/thumbnail` : null
  }));

  res.json({ items });
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = db
    .prepare<unknown[], DBMediaRow>(
      'SELECT id, filename, duration, size, thumbnail_path as thumbnailPath, relative_path as relativePath FROM media WHERE id = ?'
    )
    .get(id);
  if (!row) {
    return res.status(404).json({ error: 'Media not found' });
  }
  const job = getJob(id);
  res.json({
    ...row,
    thumbnailPath: row.thumbnailPath ? `/api/media/${row.id}/thumbnail` : null,
    job
  });
});

router.get('/:id/thumbnail', (req, res) => {
  const id = Number(req.params.id);
  const row = db
    .prepare('SELECT thumbnail_path as thumbnailPath FROM media WHERE id = ?')
    .get(id) as { thumbnailPath: string | null } | undefined;
  if (!row || !row.thumbnailPath) {
    return res.status(404).json({ error: 'Thumbnail not found' });
  }
  res.sendFile(path.resolve(row.thumbnailPath));
});

router.get('/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const job = getJob(id);
  if (!job) {
    return res.json({ state: 'idle', progress: 1 });
  }
  res.json(job);
});

router.get('/:id/manifest', async (req: AuthenticatedRequest, res, next) => {
  const id = Number(req.params.id);
  const row = db
    .prepare('SELECT id, duration, relative_path as relativePath FROM media WHERE id = ?')
    .get(id) as { id: number; duration: number; relativePath: string } | undefined;
  if (!row) {
    return res.status(404).json({ error: 'Media not found' });
  }
  const source = path.join(APP_CONFIG.mediaRoot, row.relativePath);
  try {
    const { manifestPath } = await ensureHlsManifest(id, source, row.duration);
    if (!fs.existsSync(manifestPath)) {
      return res.status(202).json({ status: 'processing' });
    }
    res.sendFile(manifestPath);
  } catch (error) {
    next(error);
  }
});

router.get('/:id/segments/:segment', (req, res) => {
  const id = Number(req.params.id);
  const segment = req.params.segment;
  const segmentPath = path.join(APP_CONFIG.cacheRoot, String(id), segment);
  if (!fs.existsSync(segmentPath)) {
    return res.status(404).json({ error: 'Segment not found' });
  }
  res.sendFile(segmentPath);
});

export default router;
