import React, { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { listMedia, MediaItem, getMediaStatus } from '../api/media';
import MediaFilterBar from '../components/MediaFilterBar';
import MediaCard from '../components/MediaCard';
import VideoPlayer from '../components/VideoPlayer';
import { useAuth } from '../context/AuthContext';

const LibraryPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [filters, setFilters] = useState<{ search: string; minDuration?: number; maxDuration?: number }>({ search: '' });
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [statusMap, setStatusMap] = useState<Record<number, { state: string; progress: number; message?: string }>>({});

  const mediaQuery = useQuery({
    queryKey: ['media', filters],
    queryFn: () => listMedia(filters),
    keepPreviousData: true
  });

  const updateStatus = useCallback(async (mediaId: number) => {
    try {
      const status = await getMediaStatus(mediaId);
      setStatusMap((prev) => ({
        ...prev,
        [mediaId]: {
          state: status.state,
          progress: status.progress ?? 0,
          message: status.message
        }
      }));
    } catch (error) {
      console.error('Failed to refresh status', error);
    }
  }, []);

  useEffect(() => {
    if (!selectedMedia) return;
    updateStatus(selectedMedia.id);
    const timer = window.setInterval(() => updateStatus(selectedMedia.id), 2000);
    return () => window.clearInterval(timer);
  }, [selectedMedia, updateStatus]);

  useEffect(() => {
    if (!selectedMedia) return;
    updateStatus(selectedMedia.id);
  }, [selectedMedia, updateStatus]);

  const handleSelect = (media: MediaItem) => {
    setSelectedMedia(media);
    updateStatus(media.id);
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-16 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-semibold">Home Cinema</h1>
            <p className="text-xs text-slate-400">Stream your private collection securely at home.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right text-xs sm:block">
              <p className="font-semibold">{user?.email}</p>
              <p className="text-slate-400">Local admin</p>
            </div>
            <button
              onClick={() => logout()}
              className="rounded-full border border-slate-700 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-indigo-400 hover:text-white"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <MediaFilterBar
          onFilter={(next) =>
            setFilters({ search: next.search, minDuration: next.minDuration, maxDuration: next.maxDuration })
          }
        />
        {mediaQuery.isLoading ? (
          <div className="flex h-64 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/40">
            <p className="animate-pulse text-sm text-slate-400">Scanning for media…</p>
          </div>
        ) : mediaQuery.data?.items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mediaQuery.data.items.map((item) => {
              const status = statusMap[item.id];
              const isProcessing = status?.state === 'running';
              return (
                <MediaCard
                  key={item.id}
                  media={item}
                  onSelect={handleSelect}
                  isProcessing={isProcessing}
                  progress={status?.progress ?? 0}
                />
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900/30 p-12 text-center text-slate-400">
            <h2 className="text-lg font-semibold text-slate-200">No media found</h2>
            <p className="mt-2 text-sm">
              Use <code>npm run --prefix backend cli -- scan</code> after placing files in your media directory.
            </p>
          </div>
        )}
      </main>
      {selectedMedia && (
        <VideoPlayer
          mediaId={selectedMedia.id}
          title={selectedMedia.filename}
          duration={selectedMedia.duration}
          status={statusMap[selectedMedia.id]}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </div>
  );
};

export default LibraryPage;
