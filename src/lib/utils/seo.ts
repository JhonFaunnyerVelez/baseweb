import type { SiteSettings } from '../../types';

export interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function generateSEO(props: SEOProps, settings: SiteSettings) {
  const {
    title,
    description,
    image = settings.seo.ogImage,
    url = settings.siteUrl,
    keywords = settings.seo.keywords,
    type = 'website'
  } = props;

  return {
    title: `${title} | ${settings.siteName}`,
    description,
    canonical: url,
    openGraph: {
      type,
      url,
      title,
      description,
      images: [{ url: image }],
      siteName: settings.siteName,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      image,
    },
    keywords: keywords.join(', '),
  };
}
