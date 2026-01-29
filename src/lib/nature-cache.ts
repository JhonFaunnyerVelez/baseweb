import { getImagesFromFolder } from './utils/storage';
import { getCached, setCache } from './cache';

const NATURE_CACHE_KEY = 'nature_images';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function getNatureImagesCached(): Promise<string[]> {
  // Check cache first
  const cached = getCached<string[]>(NATURE_CACHE_KEY);
  if (cached) {
    console.log('📦 Using cached nature images');
    return cached;
  }

  // Load fresh data
  console.log('🚀 Loading nature images from storage...');
  const images = await getImagesFromFolder('naturaleza');
  
  // Cache the results
  setCache(NATURE_CACHE_KEY, images);
  
  console.log('✅ Nature images loaded and cached:', images.length);
  return images;
}

export function clearNatureCache(): void {
  // This would be implemented if needed
  // For now, let the main cache handle it
}
