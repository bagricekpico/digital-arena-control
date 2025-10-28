import React from 'react';
import { MediaItem, thumbnailUrl } from '../api/media';
import { formatBytes, formatDuration } from '../utils/format';

interface MediaCardProps {
  media: MediaItem;
  onSelect: (media: MediaItem) => void;
  isProcessing: boolean;
  progress: number;
}

const MediaCard: React.FC<MediaCardProps> = ({ media, onSelect, isProcessing, progress }) => {
  return (
    <button
      onClick={() => onSelect(media)}
      className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 text-left shadow-lg transition hover:-translate-y-1 hover:border-indigo-400/80 hover:shadow-2xl hover:shadow-indigo-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950"
    >
      <div className="relative h-48 w-full overflow-hidden">
        {media.thumbnailPath ? (
          <img
            src={thumbnailUrl(media.id)}
            alt={media.filename}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-950">
            <span className="text-sm text-slate-500">No thumbnail</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-80" />
        <div className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-slate-900/80 px-2 py-1 text-xs font-semibold text-indigo-200 shadow-sm">
          {formatDuration(media.duration)}
        </div>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-100 transition group-hover:text-white">
          {media.filename}
        </h3>
        <p className="text-xs text-slate-400">{formatBytes(media.size)}</p>
        {isProcessing && (
          <div className="mt-3">
            <p className="mb-1 text-xs uppercase tracking-wide text-indigo-300">Transcoding…</p>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500 transition-all"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </button>
  );
};

export default MediaCard;
