const rawBase = (import.meta.env?.VITE_API_ORIGIN as string | undefined) ?? "";
const API_BASE = rawBase ? rawBase.replace(/\/$/, "") : "";

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const target = path.startsWith("http")
    ? path
    : `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
  const response = await fetch(target, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || response.statusText);
  }
  if (response.status === 204) {
    return {} as T;
  }
  return response.json();
}
