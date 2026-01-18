export const COLLECTIONS = {
  settings: 'settings',
  pages: 'pages',
  rooms: 'rooms',
  experiences: 'experiences',
  services: 'services',
  nature: 'nature',
  gallery: 'gallery',
  highlights: 'highlights',
  leads: 'leads'
} as const;

export const STORAGE_PATHS = {
  banner: 'banner',
  rooms: 'rooms',
  experiences: 'experiences',
  nature: 'nature',
  gallery: 'gallery'
} as const;

export const LANGUAGES = {
  es: { code: 'es' as const, name: 'Español', flag: '🇪🇸' },
  en: { code: 'en' as const, name: 'English', flag: '🇺🇸' }
} as const;
