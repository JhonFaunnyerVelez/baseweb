import { getGallery, getAlojamientoBannerImages, getExperienciasBannerImages, getLodgeBannerImages } from './repositories/gallery';
import { getExperiences } from './repositories/experiences';
import { getSiteSettings, getDefaultSettings } from './repositories/settings';
import { getImagesFromFolder } from './utils/storage';
import { getCached, setCache, CACHE_KEYS } from './cache';

// Types
interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  type: 'image' | 'video';
}

interface Experience {
  id: string;
  title: string;
  description: string;
  category: string;
  featured?: boolean;
  images?: string[];
}

// Global data store
interface GlobalData {
  galleryAlojamiento: GalleryImage[];
  galleryExperiencias: GalleryImage[];
  galleryLodge: GalleryImage[];
  galleryNaturaleza: string[];
  bannerAlojamiento: GalleryImage[];
  bannerExperiencias: GalleryImage[];
  bannerLodge: GalleryImage[];
  experiences: Experience[];
  siteSettings: any;
  isLoading: boolean;
  lastUpdated: number;
}

const globalData: GlobalData = {
  galleryAlojamiento: [],
  galleryExperiencias: [],
  galleryLodge: [],
  galleryNaturaleza: [],
  bannerAlojamiento: [],
  bannerExperiencias: [],
  bannerLodge: [],
  experiences: [],
  siteSettings: null,
  isLoading: false,
  lastUpdated: 0,
};

// Promise to track ongoing data loading
let loadingPromise: Promise<GlobalData> | null = null;

export async function preloadGlobalData(): Promise<GlobalData> {
  // If already loading, return the existing promise
  if (loadingPromise) {
    return loadingPromise;
  }

  // Check if we have fresh cached data
  const now = Date.now();
  const cacheTimeout = 10 * 60 * 1000; // 10 minutes
  
  if (now - globalData.lastUpdated < cacheTimeout && !globalData.isLoading) {
    console.log('📦 Using cached global data');
    return globalData;
  }

  // Start loading
  globalData.isLoading = true;
  console.log('🚀 Preloading global data...');

  loadingPromise = (async () => {
    try {
      // Load all data in parallel for maximum speed
      const [
        cachedGalleryAlojamiento,
        cachedGalleryExperiencias,
        cachedGalleryLodge,
        cachedBannerAlojamiento,
        cachedBannerExperiencias,
        cachedBannerLodge,
        cachedExperiences,
        cachedSiteSettings,
      ] = await Promise.all([
        getCached(CACHE_KEYS.GALLERY_ALOJAMIENTO),
        getCached(CACHE_KEYS.GALLERY_EXPERIENCIAS),
        getCached(CACHE_KEYS.GALLERY_LODGE),
        getCached(CACHE_KEYS.BANNER_ALOJAMIENTO),
        getCached(CACHE_KEYS.BANNER_EXPERIENCIAS),
        getCached(CACHE_KEYS.BANNER_LODGE),
        getCached(CACHE_KEYS.EXPERIENCES),
        getCached(CACHE_KEYS.SITE_SETTINGS),
      ]);

      // Load fresh data only if not cached
      const [
        galleryAlojamiento,
        galleryExperiencias,
        galleryLodge,
        bannerAlojamiento,
        bannerExperiencias,
        bannerLodge,
        experiences,
        siteSettings,
      ] = await Promise.all([
        cachedGalleryAlojamiento || getGallery('alojamiento'),
        cachedGalleryExperiencias || getGallery('experiencias'),
        cachedGalleryLodge || getGallery('lodge'),
        cachedBannerAlojamiento || getAlojamientoBannerImages(),
        cachedBannerExperiencias || getExperienciasBannerImages(),
        cachedBannerLodge || getLodgeBannerImages(),
        cachedExperiences || getExperiences(),
        cachedSiteSettings || getSiteSettings(),
      ]);

      // Update global data
      globalData.galleryAlojamiento = galleryAlojamiento as GalleryImage[];
      globalData.galleryExperiencias = galleryExperiencias as GalleryImage[];
      globalData.galleryLodge = galleryLodge as GalleryImage[];
      globalData.galleryNaturaleza = []; // Empty for now, loaded separately
      globalData.bannerAlojamiento = bannerAlojamiento as GalleryImage[];
      globalData.bannerExperiencias = bannerExperiencias as GalleryImage[];
      globalData.bannerLodge = bannerLodge as GalleryImage[];
      globalData.experiences = experiences as Experience[];
      globalData.siteSettings = siteSettings || getDefaultSettings();
      globalData.lastUpdated = now;

      // Cache the data
      setCache(CACHE_KEYS.GALLERY_ALOJAMIENTO, galleryAlojamiento);
      setCache(CACHE_KEYS.GALLERY_EXPERIENCIAS, galleryExperiencias);
      setCache(CACHE_KEYS.GALLERY_LODGE, galleryLodge);
      setCache(CACHE_KEYS.BANNER_ALOJAMIENTO, bannerAlojamiento);
      setCache(CACHE_KEYS.BANNER_EXPERIENCIAS, bannerExperiencias);
      setCache(CACHE_KEYS.BANNER_LODGE, bannerLodge);
      setCache(CACHE_KEYS.EXPERIENCES, experiences);
      if (siteSettings) {
        setCache(CACHE_KEYS.SITE_SETTINGS, siteSettings);
      }

      console.log('✅ Global data loaded successfully');
      console.log(`📊 Gallery images: ${(Array.isArray(galleryAlojamiento) ? galleryAlojamiento.length : 0) + (Array.isArray(galleryExperiencias) ? galleryExperiencias.length : 0) + (Array.isArray(galleryLodge) ? galleryLodge.length : 0)}`);
      console.log(`🎯 Banner images: ${(Array.isArray(bannerAlojamiento) ? bannerAlojamiento.length : 0) + (Array.isArray(bannerExperiencias) ? bannerExperiencias.length : 0) + (Array.isArray(bannerLodge) ? bannerLodge.length : 0)}`);
      console.log(`🌟 Experiences: ${Array.isArray(experiences) ? experiences.length : 0}`);

      return { ...globalData };
    } catch (error) {
      console.error('❌ Error loading global data:', error);
      throw error;
    } finally {
      globalData.isLoading = false;
      loadingPromise = null;
    }
  })();

  return loadingPromise;
}

// Getters for specific data
export function getGlobalGalleryAlojamiento() {
  return globalData.galleryAlojamiento;
}

export function getGlobalGalleryExperiencias() {
  return globalData.galleryExperiencias;
}

export function getGlobalGalleryLodge() {
  return globalData.galleryLodge;
}

export function getGlobalGalleryNaturaleza() {
  return globalData.galleryNaturaleza;
}

export function getGlobalBannerAlojamiento() {
  return globalData.bannerAlojamiento;
}

export function getGlobalBannerExperiencias() {
  return globalData.bannerExperiencias;
}

export function getGlobalBannerLodge() {
  return globalData.bannerLodge;
}

export function getGlobalExperiences() {
  return globalData.experiences;
}

export function getGlobalSiteSettings() {
  return globalData.siteSettings || getDefaultSettings();
}

export function isGlobalDataLoading() {
  return globalData.isLoading;
}

export function getGlobalDataStats() {
  return {
    galleryAlojamiento: globalData.galleryAlojamiento.length,
    galleryExperiencias: globalData.galleryExperiencias.length,
    galleryLodge: globalData.galleryLodge.length,
    bannerAlojamiento: globalData.bannerAlojamiento.length,
    bannerExperiencias: globalData.bannerExperiencias.length,
    bannerLodge: globalData.bannerLodge.length,
    experiences: globalData.experiences.length,
    isLoading: globalData.isLoading,
    lastUpdated: globalData.lastUpdated,
  };
}
