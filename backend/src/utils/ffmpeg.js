import { spawn } from 'node:child_process';

// Thin wrapper utilities for invoking ffmpeg/ffprobe commands. These functions
// intentionally avoid extra dependencies so they can run inside containers
// with only the FFmpeg binaries installed.

export function runCommand(command, args, { cwd } = {}) {
  return new Promise((resolve, reject) => {
    const process = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';

    process.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    process.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    process.on('error', (error) => {
      reject(error);
    });

    process.on('close', (code) => {
      if (code !== 0) {
        const error = new Error(`Command failed: ${command} ${args.join(' ')}\n${stderr}`);
        error.code = code;
        reject(error);
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}

export async function probeMedia(filePath) {
  const args = [
    '-v',
    'quiet',
    '-print_format',
    'json',
    '-show_format',
    '-show_streams',
    filePath,
  ];
  const { stdout } = await runCommand('ffprobe', args);
  return JSON.parse(stdout);
}

export async function generateThumbnail(filePath, outputPath, width = 320) {
  const args = [
    '-y',
    '-i',
    filePath,
    '-ss',
    '00:00:02.000',
    '-vframes',
    '1',
    '-vf',
    `scale=${width}:-1`,
    outputPath,
  ];
  await runCommand('ffmpeg', args);
  return outputPath;
}

export async function ensureHls(filePath, outputDir) {
  const playlistPath = `${outputDir}/index.m3u8`;
  const args = [
    '-y',
    '-i',
    filePath,
    '-codec:v',
    'libx264',
    '-codec:a',
    'aac',
    '-preset',
    'veryfast',
    '-hls_time',
    '6',
    '-hls_playlist_type',
    'vod',
    '-hls_segment_filename',
    `${outputDir}/segment_%03d.ts`,
    playlistPath,
  ];
  await runCommand('ffmpeg', args);
  return playlistPath;
}
