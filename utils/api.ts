// Central API/WebSocket base URL resolution.
//
// In local/dev and when the frontend is served by the Express backend
// (same origin), VITE_API_BASE_URL is empty and all calls stay relative.
//
// In a split production deployment (Vite frontend on Vercel + Express
// backend on a persistent host such as Render/Railway/Fly), set
// VITE_API_BASE_URL to the backend origin (e.g. https://vanhsya-api.onrender.com)
// so every REST call and the live-voice WebSocket target that backend.

const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

export const API_BASE_URL: string = rawBase ? rawBase.replace(/\/+$/, '') : '';

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (!API_BASE_URL) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function wsUrl(path: string): string {
  if (/^wss?:\/\//i.test(path)) return path;

  if (API_BASE_URL) {
    try {
      const u = new URL(API_BASE_URL);
      u.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:';
      const base = u.toString().replace(/\/+$/, '');
      return `${base}${path.startsWith('/') ? path : `/${path}`}`;
    } catch {
      // fall through to same-origin
    }
  }

  const proto =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const host = typeof window !== 'undefined' ? window.location.host : '';
  return `${proto}//${host}${path.startsWith('/') ? path : `/${path}`}`;
}