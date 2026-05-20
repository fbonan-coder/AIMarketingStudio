export const STORAGE_KEYS = {
  POSTS: 'msv1:posts',
  TONES: 'msv1:tones',
  TEMPLATES: 'msv1:templates',
  AUTHOR: 'msv1:author',
  IMAGE_PROMPT: 'msv1:imagePrompt',
} as const;

declare global {
  interface Window {
    storage: {
      get(key: string): Promise<{ value: string } | null>;
      set(key: string, value: string): Promise<void>;
    };
  }
}

export async function loadKey<T>(key: string, fallback: T): Promise<T> {
  try {
    const r = await window.storage.get(key);
    return r ? JSON.parse(r.value) : fallback;
  } catch {
    return fallback;
  }
}

export async function saveKey(key: string, value: unknown): Promise<void> {
  try {
    await window.storage.set(key, JSON.stringify(value));
  } catch {}
}
