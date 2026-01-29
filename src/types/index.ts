export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  heroBanner: {
    videoUrl?: string;
    posterUrl?: string;
    fallbackImageUrl?: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  seo: {
    keywords: string[];
    ogImage: string;
  };
}

export interface PageContent {
  slug: string;
  title: string;
  description: string;
  sections: Section[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
}

export interface Section {
  id: string;
  type: 'text' | 'gallery' | 'video' | 'cards' | 'hero';
  title?: string;
  subtitle?: string;
  content?: string;
  images?: string[];
  videoUrl?: string;
  order: number;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  capacity: number;
  beds: string;
  amenities: string[];
  images: string[];
  price?: number;
  featured: boolean;
  order: number;
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  description: string;
  images: string[];
  videoUrl?: string;
  category: string;
  featured: boolean;
  order: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  imageUrl?: string;
  order: number;
}

export interface NatureItem {
  id: string;
  title: string;
  description: string;
  category: 'fauna' | 'flora';
  images: string[];
  videoUrl?: string;
  order: number;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption?: string;
  category: string;
  order: number;
  type?: 'image' | 'video' | 'unknown';
}

export interface Highlight {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl?: string;
  order: number;
}

export interface Lead {
  nombre: string;
  email: string;
  telefono: string;
  fechaInicio?: string;
  fechaFin?: string;
  numPersonas?: number;
  mensaje: string;
  idioma: 'es' | 'en';
  paginaOrigen: string;
  createdAt: Date;
  honeypot?: string;
}

export interface Language {
  code: 'es' | 'en';
  name: string;
  flag: string;
}
