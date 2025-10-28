import fs from 'node:fs';
import path from 'node:path';
import config from '../config.js';
import {
  listMedia,
  getMediaById,
  ensureHlsForMedia,
  scanLibrary,
} from '../services/mediaService.js';

// Media endpoints provide search/filter results, prepare on-demand HLS streams,
// and serve cached assets (playlists, segments, thumbnails).

export function getMedia(req, res) {
  const { search, minDuration, maxDuration } = req.query;
  const items = listMedia({
    search,
    minDuration: minDuration ? Number(minDuration) : undefined,
    maxDuration: maxDuration ? Number(maxDuration) : undefined,
  });
  return res.json({ items });
}

export function getMediaDetail(req, res) {
  const media = getMediaById(Number(req.params.id));
  if (!media) {
    return res.status(404).json({ message: 'Media not found' });
  }
  return res.json({
    media: {
      id: media.id,
      title: media.title,
      fileSize: media.fileSize,
      duration: media.duration,
      thumbnailUrl: media.thumbnailPath ? `/api/media/${media.id}/thumbnail` : null,
    },
  });
}

export async function requestPlayback(req, res) {
  const media = getMediaById(Number(req.params.id));
  if (!media) {
    return res.status(404).json({ message: 'Media not found' });
  }
  try {
    const { generated } = await ensureHlsForMedia(media);
    return res.json({
      playlistUrl: `/api/media/${media.id}/hls/index.m3u8`,
      generated,
    });
  } catch (error) {
    console.error('[media] Failed to prepare HLS stream', error);
    return res.status(500).json({ message: 'Failed to prepare media stream' });
  }
}

export function servePlaylist(req, res) {
  const media = getMediaById(Number(req.params.id));
  if (!media) {
    return res.status(404).send('Not found');
  }
  const cacheDir = path.join(config.cachePath, 'hls', String(media.id));
  const filePath = path.resolve(cacheDir, req.params.file);
  if (!filePath.startsWith(cacheDir)) {
    return res.status(400).send('Invalid path');
  }
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Not found');
  }
  return res.sendFile(filePath);
}

export function serveThumbnail(req, res) {
  const media = getMediaById(Number(req.params.id));
  if (!media?.thumbnailPath) {
    return res.status(404).send('Not found');
  }
  const filePath = path.resolve(media.thumbnailPath);
  if (!filePath.startsWith(path.resolve(config.cachePath))) {
    return res.status(400).send('Invalid path');
  }
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Not found');
  }
  return res.sendFile(filePath);
}

export async function triggerScan(_req, res) {
  const result = await scanLibrary();
  return res.json({ status: 'ok', ...result });
}
