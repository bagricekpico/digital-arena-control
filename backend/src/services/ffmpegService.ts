import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { APP_CONFIG } from '../config.js';

export type TranscodeJobState = 'idle' | 'running' | 'error' | 'completed';

export interface TranscodeJob {
  id: string;
  mediaId: number;
  state: TranscodeJobState;
  progress: number;
  message?: string;
}

const jobs = new Map<number, TranscodeJob>();

export const getJob = (mediaId: number) => jobs.get(mediaId);

export const ensureThumbnail = async (source: string, thumbPath: string) => {
  await fs.promises.mkdir(path.dirname(thumbPath), { recursive: true });
  if (fs.existsSync(thumbPath)) return thumbPath;

  await runFfmpeg([
    '-ss',
    '00:00:02',
    '-i',
    source,
    '-frames:v',
    '1',
    '-vf',
    'scale=320:-1',
    thumbPath
  ]);

  return thumbPath;
};

const runFfmpeg = (args: string[], durationSeconds?: number, onProgress?: (progress: number) => void) =>
  new Promise<void>((resolve, reject) => {
    const ffmpeg = spawn('ffmpeg', ['-y', ...args]);

    ffmpeg.stderr.setEncoding('utf-8');

    ffmpeg.stderr.on('data', (data) => {
      if (!durationSeconds || !onProgress) return;
      const timeMatch = /time=(\d+):(\d+):(\d+\.\d+)/.exec(data);
      if (timeMatch) {
        const hours = Number(timeMatch[1]);
        const minutes = Number(timeMatch[2]);
        const seconds = Number(timeMatch[3]);
        const total = hours * 3600 + minutes * 60 + seconds;
        const progress = Math.min(1, total / durationSeconds);
        onProgress(progress);
      }
    });

    ffmpeg.on('error', reject);
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}`));
    });
  });

export const ensureHlsManifest = async (
  mediaId: number,
  source: string,
  durationSeconds: number
) => {
  const outputDir = path.join(APP_CONFIG.cacheRoot, String(mediaId));
  const manifestPath = path.join(outputDir, 'index.m3u8');

  await fs.promises.mkdir(outputDir, { recursive: true });

  if (fs.existsSync(manifestPath)) {
    return { manifestPath, outputDir };
  }

  const existingJob = jobs.get(mediaId);
  if (existingJob?.state === 'running') {
    await waitForManifest(manifestPath);
    return { manifestPath, outputDir };
  }

  const job: TranscodeJob = {
    id: `${mediaId}-${Date.now()}`,
    mediaId,
    state: 'running',
    progress: 0
  };
  jobs.set(mediaId, job);

  try {
    await runFfmpeg(
      [
        '-i',
        source,
        '-preset',
        'fast',
        '-g',
        '48',
        '-sc_threshold',
        '0',
        '-map',
        '0:v:0',
        '-map',
        '0:a:0?',
        '-c:v',
        'libx264',
        '-c:a',
        'aac',
        '-b:a',
        '128k',
        '-hls_time',
        '6',
        '-hls_playlist_type',
        'vod',
        '-hls_segment_filename',
        path.join(outputDir, 'segment-%03d.ts'),
        manifestPath
      ],
      durationSeconds,
      (progress) => {
        job.progress = progress;
      }
    );
    const manifestContent = await fs.promises.readFile(manifestPath, 'utf-8');
    if (!manifestContent.includes('segments/')) {
      const updatedManifest = manifestContent.replace(/(segment-\d+\.ts)/g, 'segments/$1');
      await fs.promises.writeFile(manifestPath, updatedManifest, 'utf-8');
    }
    job.state = 'completed';
    job.progress = 1;
  } catch (error) {
    job.state = 'error';
    job.message = error instanceof Error ? error.message : 'Unknown ffmpeg error';
    throw error;
  } finally {
    jobs.set(mediaId, job);
  }

  return { manifestPath, outputDir };
};

const waitForManifest = async (manifestPath: string) => {
  const maxAttempts = 50;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    if (fs.existsSync(manifestPath)) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
};

export const clearHlsCache = async () => {
  await fs.promises.rm(APP_CONFIG.cacheRoot, { recursive: true, force: true });
  await fs.promises.mkdir(APP_CONFIG.cacheRoot, { recursive: true });
  jobs.clear();
};
