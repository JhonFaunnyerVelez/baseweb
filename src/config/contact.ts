// Archivo de configuración centralizado para datos de contacto
// Modifica estos valores y se reflejarán en toda la web

export const CONTACT_CONFIG = {
  // Información básica del lodge
  lodge: {
    name: 'Yalakú Lodge',
    description: 'Lodge eco-natural premium en Capurganá, Colombia',
    website: 'https://yalaku-lodge.com',
    address: 'Capurganá, Chocó, Colombia',
  },

  // Contacto principal
  contact: {
    email: 'yalakulodge@gmail.com',
    phone: '+57 350 689 3717',
    phoneSecondary: '+57 350 473 5769',
  },

  // WhatsApp
  whatsapp: {
    primary: '573506893717',
    secondary: '573504735769',
    messages: {
      general: 'Hola%20Yalakú%20Lodge,%20quiero%20reservar%20un%20espacio',
      availability: 'Hola%20Yalakú%20Lodge,%20quiero%20consultar%20disponibilidad',
      room: (roomNumber: number) => `Hola%20Yalakú%20Lodge,%20quiero%20reservar%20la%20habitación%20${roomNumber}`,
      lodge: 'Hola%20Yalakú%20Lodge,%20quiero%20reservar%20una%20habitación',
    },
  },

  // Redes sociales
  socialMedia: {
    facebook: 'https://facebook.com/yalakulodge',
    instagram: 'https://www.instagram.com/yalakulodge/',
    tiktok: 'https://www.tiktok.com/@yalakulodge',
    twitter: '', // Agregar si se necesita
    youtube: '', // Agregar si se necesita
  },

  // URLs generadas dinámicamente
  urls: {
    whatsappPrimary: (message?: string) => {
      const msg = message || 'Hola%20Yalakú%20Lodge,%20quiero%20reservar';
      return `https://wa.me/${CONTACT_CONFIG.whatsapp.primary}?text=${msg}`;
    },
    whatsappSecondary: (message?: string) => {
      const msg = message || 'Hola%20Yalakú%20Lodge,%20quiero%20consultar';
      return `https://wa.me/${CONTACT_CONFIG.whatsapp.secondary}?text=${msg}`;
    },
    email: () => `mailto:${CONTACT_CONFIG.contact.email}`,
    phone: () => `tel:${CONTACT_CONFIG.contact.phone.replace(/[^0-9]/g, '')}`,
    phoneSecondary: () => `tel:${CONTACT_CONFIG.contact.phoneSecondary.replace(/[^0-9]/g, '')}`,
  },

  // SEO y metadatos
  seo: {
    keywords: ['lodge', 'capurganá', 'eco-turismo', 'colombia', 'caribe', 'yalaku', 'hotel', 'alojamiento'],
    ogImage: '/og-image.jpg',
  },

  // Banner principal
  heroBanner: {
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.firebasestorage.app/o/banner%2Fvideo-banner.mp4?alt=media&token=b26e50f9-96d3-47f7-aa77-e4a656ea43be',
    posterUrl: '',
    fallbackImageUrl: '',
    title: 'Bienvenidos a Yalakú Lodge',
    subtitle: 'Experiencia eco-natural premium en el corazón de Capurganá',
    ctaPrimary: 'Reservar por WhatsApp',
    ctaSecondary: 'Ver Alojamiento',
  },
};

// Exportar valores individuales para compatibilidad
export const { lodge, contact, whatsapp, socialMedia, urls, seo, heroBanner } = CONTACT_CONFIG;

// Funciones helper para uso común
export const getWhatsAppLink = (type: 'primary' | 'secondary' = 'primary', customMessage?: string) => {
  if (type === 'primary') {
    return urls.whatsappPrimary(customMessage);
  }
  return urls.whatsappSecondary(customMessage);
};

export const getContactInfo = () => ({
  email: contact.email,
  phone: contact.phone,
  phoneSecondary: contact.phoneSecondary,
  address: lodge.address,
});

export const getSocialLinks = () => socialMedia;
