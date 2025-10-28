import React, { useEffect, useRef } from 'react';
import { manifestUrl } from '../api/media';
import { formatDuration } from '../utils/format';

interface VideoPlayerProps {
  mediaId: number;
  title: string;
  duration: number;
  onClose: () => void;
  status?: { state: string; progress: number; message?: string };
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ mediaId, title, duration, onClose, status }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isMounted = true;
    let hlsInstance: any;

    const setup = async () => {
      if (!isMounted) return;
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = manifestUrl(mediaId);
        await video.play().catch(() => void 0);
        return;
      }

      try {
        const module = await import(
          /* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/hls.js@1.5.8/+esm'
        );
        const Hls: any = module.default ?? module;

        if (!Hls.isSupported()) {
          video.src = manifestUrl(mediaId);
          await video.play().catch(() => void 0);
          return;
        }

        hlsInstance = new Hls({
          xhrSetup: (xhr: XMLHttpRequest) => {
            xhr.withCredentials = true;
          }
        });
        hlsInstance.loadSource(manifestUrl(mediaId));
        hlsInstance.attachMedia(video);
        video.play().catch(() => void 0);
      } catch (error) {
        console.error('Failed to load hls.js from CDN', error);
        video.src = manifestUrl(mediaId);
        await video.play().catch(() => void 0);
      }
    };

    setup();

    return () => {
      isMounted = false;
      if (hlsInstance) {
        hlsInstance.destroy();
      }
    };
  }, [mediaId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/50">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/60 px-3 py-1 text-sm font-medium text-slate-100 transition hover:bg-slate-950"
        >
          Close
        </button>
        <div className="aspect-video w-full bg-black">
          <video ref={videoRef} controls className="h-full w-full bg-black" autoPlay playsInline />
        </div>
        <div className="flex flex-col gap-2 border-t border-slate-800 bg-slate-900/80 px-6 py-4 text-slate-200 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-slate-400">Duration · {formatDuration(duration)}</p>
          </div>
          {status && status.state !== 'idle' && (
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-1">
                <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
                {status.state === 'running' ? 'Transcoding' : status.state}
              </span>
              <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500 transition-all"
                  style={{ width: `${Math.round((status.progress ?? 0) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
