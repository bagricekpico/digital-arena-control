import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { RefreshCw, Search } from "lucide-react";

interface MediaItem {
  id: number;
  title: string;
  duration: number | null;
  fileSize: number;
  thumbnailUrl: string | null;
}

function formatDuration(seconds: number | null) {
  if (!seconds) return "--";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

const durations = [
  { label: "Any", value: [0, 0] as [number, number] },
  { label: "< 10 min", value: [0, 600] as [number, number] },
  { label: "10-30 min", value: [600, 1800] as [number, number] },
  { label: "30-90 min", value: [1800, 5400] as [number, number] },
  { label: "> 90 min", value: [5400, 0] as [number, number] },
];

const Library = () => {
  const { user, logout } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [durationFilter, setDurationFilter] = useState<[number, number]>(durations[0].value);

  const query = useQuery({
    queryKey: ["media", { search, durationFilter: durationFilter.join(":") }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search.trim().length) {
        params.set("search", search.trim());
      }
      if (durationFilter[0]) {
        params.set("minDuration", String(durationFilter[0]));
      }
      if (durationFilter[1]) {
        params.set("maxDuration", String(durationFilter[1]));
      }
      const queryString = params.toString();
      const endpoint = queryString ? `/api/media?${queryString}` : "/api/media";
      const data = await apiRequest<{ items: MediaItem[] }>(endpoint);
      return data.items;
    },
    enabled: !!user,
  });

  const scanMutation = useMutation({
    mutationFn: () => apiRequest<{ status: string }>("/api/media/scan", { method: "POST" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 backdrop-blur bg-slate-950/70 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">My Media Library</h1>
            <p className="text-slate-400 text-sm">Signed in as <span className="font-medium text-slate-200">{user?.username}</span>. Browse indexed files and stream instantly.</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scanMutation.mutate()}
              disabled={scanMutation.isPending}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium transition hover:border-slate-500 hover:bg-slate-800 disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${scanMutation.isPending ? "animate-spin" : ""}`} />
              {scanMutation.isPending ? "Scanning…" : "Reindex"}
            </button>
            <button
              type="button"
              onClick={() => {
                logout().catch(console.error);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-200"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {scanMutation.isError && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {(scanMutation.error as Error).message}
          </div>
        )}

        {scanMutation.isSuccess && !scanMutation.isPending && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            Library refreshed successfully{scanMutation.data?.status ? ` (${scanMutation.data.status})` : "."}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search filenames"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-3 pl-10 pr-4 text-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
            />
          </label>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm">
            <span className="text-slate-400">Duration</span>
            <div className="flex gap-2">
              {durations.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className={`rounded-full px-3 py-1 transition text-xs md:text-sm border ${
                    durationFilter === option.value
                      ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                      : "border-transparent bg-slate-800/80 text-slate-300 hover:border-slate-600"
                  }`}
                  onClick={() => setDurationFilter(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {query.isLoading ? (
          <div className="grid place-items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-400" />
          </div>
        ) : query.isError ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-6 text-red-200">
            {(query.error as Error).message}
          </div>
        ) : query.data && query.data.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-10 text-center text-slate-400">
            No media found. Drop files into your configured media folder and reindex.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {query.data?.map((item) => (
              <Link
                to={`/media/${item.id}`}
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 transition hover:-translate-y-1 hover:border-indigo-400/80 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <div className="relative aspect-video overflow-hidden">
                  {item.thumbnailUrl ? (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-slate-950 text-slate-500">
                      No thumbnail
                    </div>
                  )}
                  <div className="absolute right-3 top-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-200">
                    {formatDuration(item.duration)}
                  </div>
                </div>
                <div className="space-y-2 px-4 py-4">
                  <h2 className="truncate text-sm font-medium text-slate-50">{item.title}</h2>
                  <p className="text-xs text-slate-400">{formatSize(item.fileSize)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Library;
