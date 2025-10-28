import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Play, Loader2, ArrowLeft } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { loadHls } from "@/lib/hls";

interface MediaDetail {
  id: number;
  title: string;
  duration: number | null;
  thumbnailUrl: string | null;
  fileSize: number;
}

const Player = () => {
  const { id } = useParams();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playlistUrl, setPlaylistUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "preparing" | "ready" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setPlaylistUrl(null);
    setStatus("idle");
    setErrorMessage(null);
  }, [id]);

  const detailQuery = useQuery({
    queryKey: ["media", id],
    queryFn: async () => {
      const data = await apiRequest<{ media: MediaDetail }>(`/api/media/${id}`);
      return data.media;
    },
    enabled: !!id,
  });

  const playMutation = useMutation({
    mutationFn: async () => {
      if (!id) throw new Error("Missing media id");
      const data = await apiRequest<{ playlistUrl: string; generated: boolean }>(`/api/media/${id}/play`, {
        method: "POST",
      });
      return data;
    },
    onMutate: () => {
      setStatus("preparing");
      setErrorMessage(null);
    },
    onSuccess: (data) => {
      setPlaylistUrl(data.playlistUrl);
      setStatus("ready");
    },
    onError: (error) => {
      setStatus("error");
      setErrorMessage((error as Error).message);
    },
  });

  useEffect(() => {
    if (!playlistUrl || !videoRef.current) {
      return;
    }
    const video = videoRef.current;

    async function attach() {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = playlistUrl;
        await video.play().catch(() => undefined);
        return;
      }
      try {
        const Hls = await loadHls();
        const hls = new Hls({
          xhrSetup: (xhr: XMLHttpRequest) => {
            xhr.withCredentials = true;
          },
        });
        hls.loadSource(playlistUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => undefined);
        });
        return () => {
          hls.destroy();
        };
      } catch (error) {
        console.error("Failed to initialize hls", error);
        setStatus("error");
        setErrorMessage("Failed to initialize hls.js. Check network access or install the library locally.");
      }
    }

    const cleanup = attach();
    return () => {
      Promise.resolve(cleanup).then((dispose) => {
        if (typeof dispose === "function") {
          dispose();
        }
      });
    };
  }, [playlistUrl]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-indigo-200 hover:text-indigo-100">
              <ArrowLeft className="h-4 w-4" /> Back to library
            </Link>
            <h1 className="text-3xl font-semibold">{detailQuery.data?.title ?? "Loading…"}</h1>
            <p className="text-sm text-slate-400">Ready-to-stream HLS with on-demand transcoding.</p>
          </div>
          <button
            type="button"
            onClick={() => playMutation.mutate()}
            disabled={playMutation.isPending || status === "ready" || detailQuery.isError}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-5 py-2 text-sm font-medium text-indigo-100 transition hover:border-indigo-300 hover:bg-indigo-500/30 disabled:opacity-60"
          >
            {playMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {status === "ready" ? "Streaming" : "Start playback"}
          </button>
        </div>

        {detailQuery.isLoading && (
          <div className="grid place-items-center rounded-xl border border-slate-800 bg-slate-900/60 p-8 text-sm text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin" /> Preparing metadata…
          </div>
        )}

        {detailQuery.isError && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
            {(detailQuery.error as Error).message}
          </div>
        )}

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-indigo-900/20">
          <video
            ref={videoRef}
            controls
            poster={detailQuery.data?.thumbnailUrl ?? undefined}
            className="w-full bg-black aspect-video"
          />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-3 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Status:</span>
            <span className="font-medium text-indigo-200">
              {status === "idle" && "Waiting"}
              {status === "preparing" && "Transcoding / loading segments"}
              {status === "ready" && "Streaming"}
              {status === "error" && "Failed"}
            </span>
          </div>
          {errorMessage && (
            <p className="text-xs text-red-300">{errorMessage}</p>
          )}
          {playMutation.data?.generated && status === "ready" && (
            <p className="text-xs text-slate-400">
              Freshly generated HLS playlist cached to disk for faster future playback.
            </p>
          )}
          <div className="grid gap-2 text-xs sm:grid-cols-2">
            <div>
              <span className="text-slate-500">Duration:</span> {detailQuery.data?.duration ? `${Math.round(detailQuery.data.duration / 60)} minutes` : "Unknown"}
            </div>
            <div>
              <span className="text-slate-500">File size:</span> {detailQuery.data ? `${(detailQuery.data.fileSize / 1024 / 1024).toFixed(1)} MB` : "--"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
