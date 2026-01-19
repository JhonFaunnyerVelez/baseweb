import { getCached, setCache } from '../cache';
import type { SiteSettings } from '../../types';
import { CONTACT_CONFIG } from '../../config/contact';

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const cacheKey = 'site-settings';
  const cached = getCached<SiteSettings>(cacheKey);
  if (cached) return cached;

  // Return default settings immediately (Firebase disabled for now)
  const settings = getDefaultSettings();
  setCache(cacheKey, settings);
  return settings;
}

export function getDefaultSettings(): SiteSettings {
  return {
    siteName: CONTACT_CONFIG.lodge.name,
    siteDescription: CONTACT_CONFIG.lodge.description,
    siteUrl: CONTACT_CONFIG.lodge.website,
    whatsappNumber: CONTACT_CONFIG.whatsapp.primary,
    phone: CONTACT_CONFIG.contact.phone,
    email: CONTACT_CONFIG.contact.email,
    address: CONTACT_CONFIG.lodge.address,
    socialMedia: {
      facebook: CONTACT_CONFIG.socialMedia.facebook,
      instagram: CONTACT_CONFIG.socialMedia.instagram,
      tiktok: CONTACT_CONFIG.socialMedia.tiktok,
      twitter: CONTACT_CONFIG.socialMedia.twitter,
      youtube: CONTACT_CONFIG.socialMedia.youtube,
    },
    heroBanner: {
      videoUrl: CONTACT_CONFIG.heroBanner.videoUrl,
      posterUrl: CONTACT_CONFIG.heroBanner.posterUrl,
      fallbackImageUrl: CONTACT_CONFIG.heroBanner.fallbackImageUrl,
      title: CONTACT_CONFIG.heroBanner.title,
      subtitle: CONTACT_CONFIG.heroBanner.subtitle,
      ctaPrimary: CONTACT_CONFIG.heroBanner.ctaPrimary,
      ctaSecondary: CONTACT_CONFIG.heroBanner.ctaSecondary,
    },
    seo: {
      keywords: CONTACT_CONFIG.seo.keywords,
      ogImage: CONTACT_CONFIG.seo.ogImage,
    },
  };
}
