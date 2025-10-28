const HLS_CDN = "https://cdn.jsdelivr.net/npm/hls.js@1.5.13/dist/hls.min.js";

// Dynamically load hls.js from a CDN. In production you can swap this with a
// local file by changing the URL or bundling the library directly.

type HlsEventMap = {
  MANIFEST_PARSED: string;
};

export interface HlsInstance {
  loadSource: (url: string) => void;
  attachMedia: (media: HTMLMediaElement) => void;
  on: (event: string, handler: (...args: unknown[]) => void) => void;
  destroy: () => void;
}

export interface HlsConstructor {
  new (config?: Record<string, unknown>): HlsInstance;
  isSupported: () => boolean;
  Events: HlsEventMap;
}

declare global {
  interface Window {
    Hls?: HlsConstructor;
  }
}

export async function loadHls(): Promise<HlsConstructor> {
  if (window.Hls) {
    return window.Hls;
  }
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = HLS_CDN;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load hls.js"));
    document.head.appendChild(script);
  });
  if (!window.Hls) {
    throw new Error("hls.js failed to load");
  }
  return window.Hls;
}
