// Enhanced in-memory cache for Firebase data
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes for better performance

export function getCached<T>(key: string): T | null {
  const cached = cache.get(key);
  if (!cached) return null;
  
  const now = Date.now();
  if (now - cached.timestamp > CACHE_DURATION) {
    cache.delete(key);
    return null;
  }
  
  return cached.data as T;
}

export function setCache<T>(key: string, data: T): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
}

export function clearCache(key?: string): void {
  if (key) {
    cache.delete(key);
  } else {
    cache.clear();
  }
}

export function getCacheStats(): { size: number; keys: string[] } {
  return {
    size: cache.size,
    keys: Array.from(cache.keys()),
  };
}

// Cache keys constants
export const CACHE_KEYS = {
  GALLERY_ALOJAMIENTO: 'gallery_alojamiento',
  GALLERY_EXPERIENCIAS: 'gallery_experiencias',
  GALLERY_LODGE: 'gallery_lodge',
  BANNER_ALOJAMIENTO: 'banner_alojamiento',
  BANNER_EXPERIENCIAS: 'banner_experiencias',
  BANNER_LODGE: 'banner_lodge',
  EXPERIENCES: 'experiences',
  SITE_SETTINGS: 'site_settings',
} as const;
