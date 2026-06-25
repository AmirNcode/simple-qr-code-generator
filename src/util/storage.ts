/** Small, defensive wrappers around localStorage (JSON, never throws). */

export const STORAGE_KEYS = {
  config: "simpleqr:config:v1",
  templates: "simpleqr:templates:v1",
  theme: "simpleqr:theme:v1",
} as const;

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be full or disabled (private mode); ignore.
  }
}
