import { getCached, setCache } from '../cache';
import type { SiteSettings } from '../../types';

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
    siteName: 'Yalakú Lodge',
    siteDescription: 'Lodge eco-natural premium en Capurganá, Colombia',
    siteUrl: 'https://yalaku-lodge.com',
    whatsappNumber: '573001234567',
    phone: '+57 300 123 4567',
    email: 'info@yalaku-lodge.com',
    address: 'Capurganá, Chocó, Colombia',
    socialMedia: {
      facebook: 'https://facebook.com/yalakulodge',
      instagram: 'https://instagram.com/yalakulodge',
    },
    heroBanner: {
      videoUrl: 'https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.firebasestorage.app/o/banner%2Fvideo-banner.mp4?alt=media&token=b26e50f9-96d3-47f7-aa77-e4a656ea43be',
      posterUrl: '',
      fallbackImageUrl: '',
      title: 'Bienvenidos a Yalakú Lodge',
      subtitle: 'Experiencia eco-natural premium en el corazón de Capurganá',
      ctaPrimary: 'Reservar por WhatsApp',
      ctaSecondary: 'Ver Alojamiento',
    },
    seo: {
      keywords: ['lodge', 'capurganá', 'eco-turismo', 'colombia', 'caribe'],
      ogImage: '/og-image.jpg',
    },
  };
}
