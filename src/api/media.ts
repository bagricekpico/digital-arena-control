import { apiRequest, API_BASE } from './client';

export interface MediaItem {
  id: number;
  filename: string;
  duration: number;
  size: number;
  thumbnailPath: string | null;
  relativePath: string;
}

export interface MediaListResponse {
  items: MediaItem[];
}

export interface MediaStatus {
  id: number;
  filename: string;
  duration: number;
  size: number;
  thumbnailPath: string | null;
  relativePath: string;
  job?: { state: string; progress: number; message?: string };
}

export const listMedia = (params: { search?: string; minDuration?: number; maxDuration?: number }) => {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.minDuration) query.set('minDuration', String(params.minDuration));
  if (params.maxDuration) query.set('maxDuration', String(params.maxDuration));
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return apiRequest<MediaListResponse>(`/api/media${suffix}`);
};

export const getMedia = (id: number) => apiRequest<MediaStatus>(`/api/media/${id}`);

export const getMediaStatus = (id: number) =>
  apiRequest<{ state: string; progress: number; message?: string }>(`/api/media/${id}/status`);

export const thumbnailUrl = (id: number) => `${API_BASE}/api/media/${id}/thumbnail`;

export const manifestUrl = (id: number) => `${API_BASE}/api/media/${id}/manifest`;

export const segmentUrl = (id: number, segment: string) => `${API_BASE}/api/media/${id}/segments/${segment}`;
