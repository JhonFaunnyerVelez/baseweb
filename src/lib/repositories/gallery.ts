import type { GalleryItem } from '../../types';
import { storage } from '../firebase';
import { ref, listAll, getDownloadURL } from 'firebase/storage';

// Función para detectar si un archivo es un video
function isVideoFile(fileName: string): boolean {
  const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.flv', '.wmv', '.m4v'];
  const extension = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));
  return videoExtensions.includes(extension);
}

// Función para detectar si un archivo es una imagen
function isImageFile(fileName: string): boolean {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.tiff'];
  const extension = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));
  return imageExtensions.includes(extension);
}

export async function getGallery(section?: string): Promise<GalleryItem[]> {
  console.log('=== INICIO getGallery ===');
  console.log('Parámetro section:', section);
  console.log('Storage disponible:', !!storage);
  
  try {
    // Intentar obtener imágenes de Firebase Storage
    console.log('Creando referencia al storage...');
    const storageRef = ref(storage);
    console.log('Storage ref creado:', storageRef);
    
    // Para cualquier sección, buscar en la carpeta especificada
    const folderRef = section ? ref(storageRef, section) : storageRef;
    const searchPath = section || 'root';
    
    console.log('Folder ref creado:', folderRef);
    console.log('Buscando en folder:', searchPath);
    
    console.log('Ejecutando listAll...');
    const result = await listAll(folderRef);
    console.log('listAll completado:', result);
    
    const items = result.items;
    console.log('Items encontrados:', items);
    console.log('Archivos encontrados en Storage:', items.length);
    
    if (items.length > 0) {
      console.log('Procesando URLs de archivos...');
      // Obtener URLs de descarga para todos los archivos (imágenes y videos)
      const filePromises = items.map(async (item, index) => {
        console.log(`Procesando item ${index}:`, item.name);
        const url = await getDownloadURL(item);
        console.log(`URL obtenida para ${item.name}:`, url);
        
        // Identificar si es video o imagen
        const isVideo = isVideoFile(item.name);
        const isImage = isImageFile(item.name);
        const fileType = isVideo ? 'video' : (isImage ? 'image' : 'unknown');
        
        console.log(`Tipo de archivo ${item.name}:`, fileType);
        
        return {
          id: item.name,
          url: url,
          caption: `${fileType === 'video' ? 'Video' : 'Imagen'} ${index + 1} de ${section}`,
          category: section || 'general',
          order: index,
          type: fileType as 'image' | 'video' | 'unknown'
        };
      });
      
      console.log('Esperando todas las URLs...');
      const files = await Promise.all(filePromises);
      
      // Separar imágenes y videos
      const images = files.filter(file => file.type === 'image');
      const videos = files.filter(file => file.type === 'video');
      
      console.log('Imágenes encontradas:', images.length);
      console.log('Videos encontrados:', videos.length);
      console.log('Archivos desconocidos:', files.filter(f => f.type === 'unknown').length);
      
      // Mostrar detalles de los videos encontrados
      if (videos.length > 0) {
        console.log('=== VIDEOS ENCONTRADOS ===');
        videos.forEach((video, index) => {
          console.log(`Video ${index + 1}: ${video.id} - ${video.url}`);
        });
        console.log('========================');
      }
      
      console.log('Archivos de Firebase cargados:', files.length);
      console.log('=== FIN getGallery (Firebase) ===');
      return files;
    } else {
      console.log('No hay imágenes en Firebase Storage, usando imágenes de ejemplo');
    }
  } catch (error) {
    console.log('Error en getGallery:', error);
    console.log('Error details:', (error as Error).message);
    console.log('Error stack:', (error as Error).stack);
  }
  
  // Si hay error o no hay imágenes, usar imágenes de ejemplo
  console.log('Usando imágenes de ejemplo...');
  if (section === 'lodge') {
    const exampleImages = [
      {
        id: '1',
        url: 'https://images.unsplash.com/photo-1566073771259-6aafc6025577?w=800&h=600&fit=crop',
        caption: 'Santuario Natural - Donde la selva abraza nuestra arquitectura',
        category: 'lodge',
        order: 0
      },
      {
        id: '2',
        url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=1000&fit=crop',
        caption: 'Sueño Kuna - Nuestra suite inspirada en las casas tradicionales',
        category: 'lodge',
        order: 1
      },
      {
        id: '3',
        url: 'https://images.unsplash.com/photo-1611892440177-4f10e561b7b3?w=800&h=600&fit=crop',
        caption: 'Ritual del Agua - Baño sagrado con elementos naturales del Caribe',
        category: 'lodge',
        order: 2
      },
      {
        id: '4',
        url: 'https://images.unsplash.com/photo-1520250497571-114f2f736dcc?w=800&h=900&fit=crop',
        caption: 'Mirada al Infinito - Terraza donde el cielo se encuentra con el mar',
        category: 'lodge',
        order: 3
      },
      {
        id: '5',
        url: 'https://images.unsplash.com/photo-1445019980597-a93c956c562a?w=800&h=600&fit=crop',
        caption: 'Fuego Sagrado - Cocina que honra las tradiciones ancestrales',
        category: 'lodge',
        order: 4
      },
      {
        id: '6',
        url: 'https://images.unsplash.com/photo-1571003123894-1f05e4d370b4?w=800&h=700&fit=crop',
        caption: 'Espejo del Cielo - Piscina infinita reflejando el paraíso',
        category: 'lodge',
        order: 5
      },
      {
        id: '7',
        url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=800&fit=crop',
        caption: 'Armonía Interior - Spa donde el cuerpo y alma se reencuentran',
        category: 'lodge',
        order: 6
      },
      {
        id: '8',
        url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
        caption: 'Círculo de Historias - Lugar donde las leyendas cobran vida',
        category: 'lodge',
        order: 7
      }
    ];
    
    console.log('Retornando imágenes de ejemplo:', exampleImages.length);
    console.log('=== FIN getGallery (Ejemplo) ===');
    return exampleImages;
  }
  
  // Para otras secciones, retornar imágenes específicas o genéricas
  if (section === 'alojamiento') {
    const alojamientoImages = [
      {
        id: '1',
        url: 'https://images.unsplash.com/photo-1566073771259-6aafc6025577?w=800&h=600&fit=crop',
        caption: 'Santuario del Descanso - Suite para 2 personas con aire acondicionado',
        category: 'alojamiento',
        order: 0
      },
      {
        id: '2',
        url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=1000&fit=crop',
        caption: 'Nido Familiar - Habitación triple con vistas al jardín tropical',
        category: 'alojamiento',
        order: 1
      },
      {
        id: '3',
        url: 'https://images.unsplash.com/photo-1611892440177-4f10e561b7b3?w=800&h=600&fit=crop',
        caption: 'Refugio del Sol - Espacio acogedor con ventilación natural',
        category: 'alojamiento',
        order: 2
      },
      {
        id: '4',
        url: 'https://images.unsplash.com/photo-1520250497571-114f2f736dcc?w=800&h=900&fit=crop',
        caption: 'Terraza Tropical - Hamacas y vistas al Caribe',
        category: 'alojamiento',
        order: 3
      },
      {
        id: '5',
        url: 'https://images.unsplash.com/photo-1445019980597-a93c956c562a?w=800&h=600&fit=crop',
        caption: 'Espacio Compartido - Ideal para grupos',
        category: 'alojamiento',
        order: 4
      },
      {
        id: '6',
        url: 'https://images.unsplash.com/photo-1571003123894-1f05e4d370b4?w=800&h=700&fit=crop',
        caption: 'Paraíso Acuático - Con acceso a piscina',
        category: 'alojamiento',
        order: 5
      }
    ];
    console.log('Retornando imágenes de alojamiento:', alojamientoImages.length);
    console.log('=== FIN getGallery (Alojamiento) ===');
    return alojamientoImages;
  }
  
  const genericImages = [
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      caption: 'Nuestro hermoso lodge',
      category: section || 'general',
      order: 0
    }
  ];
  console.log('Retornando imágenes genéricas:', genericImages.length);
  console.log('=== FIN getGallery (Genérico) ===');
  return genericImages;
}

// Función específica para obtener imágenes del banner del lodge desde lodge/bannerlodge
export async function getLodgeBannerImages(): Promise<GalleryItem[]> {
  console.log('=== INICIO getLodgeBannerImages ===');
  console.log('Storage disponible:', !!storage);
  
  try {
    // Intentar obtener imágenes de Firebase Storage desde lodge/bannerlodge
    console.log('Creando referencia al storage...');
    const storageRef = ref(storage);
    const bannerRef = ref(storageRef, 'lodge/bannerlodge');
    console.log('Banner ref creado:', bannerRef);
    console.log('Buscando en folder: lodge/bannerlodge');
    
    console.log('Ejecutando listAll...');
    const result = await listAll(bannerRef);
    console.log('listAll completado:', result);
    
    const items = result.items;
    console.log('Items encontrados:', items);
    console.log('Archivos encontrados en bannerlodge:', items.length);
    
    if (items.length > 0) {
      console.log('Procesando URLs de imágenes del banner...');
      // Obtener URLs de descarga para todas las imágenes
      const imagePromises = items.map(async (item, index) => {
        console.log(`Procesando banner item ${index}:`, item.name);
        const url = await getDownloadURL(item);
        console.log(`URL obtenida para ${item.name}:`, url);
        
        // Identificar si es video o imagen
        const isVideo = isVideoFile(item.name);
        const isImage = isImageFile(item.name);
        const fileType = isVideo ? 'video' : (isImage ? 'image' : 'unknown');
        
        return {
          id: item.name,
          url: url,
          caption: `Banner Lodge ${index + 1}`,
          category: 'lodge-banner',
          order: index,
          type: fileType as 'image' | 'video' | 'unknown'
        };
      });
      
      console.log('Esperando todas las URLs del banner...');
      let images = await Promise.all(imagePromises);
      
      // Randomizar las imágenes del banner
      images = images.sort(() => Math.random() - 0.5);
      console.log('Imágenes del banner randomizadas');
      
      console.log('Imágenes del banner cargadas:', images.length);
      console.log('=== FIN getLodgeBannerImages (Firebase) ===');
      return images;
    } else {
      console.log('No hay imágenes en lodge/bannerlodge, usando imágenes de ejemplo para banner');
    }
  } catch (error) {
    console.log('Error en getLodgeBannerImages:', error);
    console.log('Error details:', (error as Error).message);
    console.log('Error stack:', (error as Error).stack);
  }
  
  // Si hay error o no hay imágenes, usar imágenes de ejemplo para el banner
  console.log('Usando imágenes de ejemplo para banner...');
  const bannerExampleImages = [
    {
      id: 'banner1',
      url: 'https://images.unsplash.com/photo-1566073771259-6aafc6025577?w=1200&h=800&fit=crop',
      caption: 'Santuario Natural - Donde la selva abraza nuestra arquitectura',
      category: 'lodge-banner',
      order: 0,
      type: 'image' as const
    },
    {
      id: 'banner2',
      url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
      caption: 'Sueño Kuna - Nuestra suite inspirada en las casas tradicionales',
      category: 'lodge-banner',
      order: 1,
      type: 'image' as const
    },
    {
      id: 'banner3',
      url: 'https://images.unsplash.com/photo-1611892440177-4f10e561b7b3?w=1200&h=800&fit=crop',
      caption: 'Ritual del Agua - Baño sagrado con elementos naturales del Caribe',
      category: 'lodge-banner',
      order: 2,
      type: 'image' as const
    },
    {
      id: 'banner4',
      url: 'https://images.unsplash.com/photo-1520250497571-114f2f736dcc?w=1200&h=800&fit=crop',
      caption: 'Mirada al Infinito - Terraza donde el cielo se encuentra con el mar',
      category: 'lodge-banner',
      order: 3,
      type: 'image' as const
    },
    {
      id: 'banner5',
      url: 'https://images.unsplash.com/photo-1445019980597-a93c956c562a?w=1200&h=800&fit=crop',
      caption: 'Fuego Sagrado - Cocina que honra las tradiciones ancestrales',
      category: 'lodge-banner',
      order: 4,
      type: 'image' as const
    },
    {
      id: 'banner6',
      url: 'https://images.unsplash.com/photo-1571003123894-1f05e4d370b4?w=1200&h=800&fit=crop',
      caption: 'Espejo del Cielo - Piscina infinita reflejando el paraíso',
      category: 'lodge-banner',
      order: 5,
      type: 'image' as const
    }
  ];
  
  // Randomizar las imágenes de ejemplo para el banner
  const randomBannerImages = bannerExampleImages.sort(() => Math.random() - 0.5);
  console.log('Retornando imágenes de ejemplo para banner randomizadas:', randomBannerImages.length);
  console.log('=== FIN getLodgeBannerImages (Ejemplo) ===');
  return randomBannerImages;
}

// Función específica para obtener imágenes del banner del alojamiento desde alojamiento/banneralojamiento
export async function getAlojamientoBannerImages(): Promise<GalleryItem[]> {
  console.log('=== INICIO getAlojamientoBannerImages ===');
  console.log('Storage disponible:', !!storage);
  
  try {
    // Intentar obtener imágenes de Firebase Storage desde alojamiento/banneralojamiento
    console.log('Creando referencia al storage...');
    const storageRef = ref(storage);
    const bannerRef = ref(storageRef, 'alojamiento/banneralojamiento');
    console.log('Banner ref creado:', bannerRef);
    console.log('Buscando en folder: alojamiento/banneralojamiento');
    
    console.log('Ejecutando listAll...');
    const result = await listAll(bannerRef);
    console.log('listAll completado:', result);
    
    const items = result.items;
    console.log('Items encontrados:', items);
    console.log('Archivos encontrados en banneralojamiento:', items.length);
    
    if (items.length > 0) {
      console.log('Procesando URLs de imágenes del banner...');
      // Obtener URLs de descarga para todas las imágenes
      const imagePromises = items.map(async (item, index) => {
        console.log(`Procesando banner item ${index}:`, item.name);
        const url = await getDownloadURL(item);
        console.log(`URL obtenida para ${item.name}:`, url);
        
        // Identificar si es video o imagen
        const isVideo = isVideoFile(item.name);
        const isImage = isImageFile(item.name);
        const fileType = isVideo ? 'video' : (isImage ? 'image' : 'unknown');
        
        return {
          id: item.name,
          url: url,
          caption: `Banner Alojamiento ${index + 1}`,
          category: 'alojamiento-banner',
          order: index,
          type: fileType as 'image' | 'video' | 'unknown'
        };
      });
      
      console.log('Esperando todas las URLs del banner...');
      let images = await Promise.all(imagePromises);
      
      // Randomizar las imágenes del banner
      images = images.sort(() => Math.random() - 0.5);
      console.log('Imágenes del banner de alojamiento randomizadas');
      
      console.log('Imágenes del banner de alojamiento cargadas:', images.length);
      console.log('=== FIN getAlojamientoBannerImages (Firebase) ===');
      return images;
    } else {
      console.log('No hay imágenes en alojamiento/banneralojamiento, usando imágenes de ejemplo para banner');
    }
  } catch (error) {
    console.log('Error en getAlojamientoBannerImages:', error);
    console.log('Error details:', (error as Error).message);
    console.log('Error stack:', (error as Error).stack);
  }
  
  // Si hay error o no hay imágenes, usar imágenes de ejemplo para el banner
  console.log('Usando imágenes de ejemplo para banner de alojamiento...');
  const bannerExampleImages = [
    {
      id: 'alojamiento-banner1',
      url: 'https://images.unsplash.com/photo-1566073771259-6aafc6025577?w=1200&h=800&fit=crop',
      caption: 'Santuario del Descanso - Suite para 2 personas con aire acondicionado',
      category: 'alojamiento-banner',
      order: 0,
      type: 'image' as const
    },
    {
      id: 'alojamiento-banner2',
      url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
      caption: 'Nido Familiar - Habitación triple con vistas al jardín tropical',
      category: 'alojamiento-banner',
      order: 1,
      type: 'image' as const
    },
    {
      id: 'alojamiento-banner3',
      url: 'https://images.unsplash.com/photo-1611892440177-4f10e561b7b3?w=1200&h=800&fit=crop',
      caption: 'Refugio del Sol - Espacio acogedor con ventilación natural',
      category: 'alojamiento-banner',
      order: 2,
      type: 'image' as const
    },
    {
      id: 'alojamiento-banner4',
      url: 'https://images.unsplash.com/photo-1520250497571-114f2f736dcc?w=1200&h=800&fit=crop',
      caption: 'Terraza Tropical - Hamacas y vistas al Caribe',
      category: 'alojamiento-banner',
      order: 3,
      type: 'image' as const
    },
    {
      id: 'alojamiento-banner5',
      url: 'https://images.unsplash.com/photo-1445019980597-a93c956c562a?w=1200&h=800&fit=crop',
      caption: 'Espacio Compartido - Ideal para grupos',
      category: 'alojamiento-banner',
      order: 4,
      type: 'image' as const
    },
    {
      id: 'alojamiento-banner6',
      url: 'https://images.unsplash.com/photo-1571003123894-1f05e4d370b4?w=1200&h=800&fit=crop',
      caption: 'Paraíso Acuático - Con acceso a piscina',
      category: 'alojamiento-banner',
      order: 5,
      type: 'image' as const
    }
  ];
  
  // Randomizar las imágenes de ejemplo para el banner
  const randomBannerImages = bannerExampleImages.sort(() => Math.random() - 0.5);
  console.log('Retornando imágenes de ejemplo para banner de alojamiento randomizadas:', randomBannerImages.length);
  console.log('=== FIN getAlojamientoBannerImages (Ejemplo) ===');
  return randomBannerImages;
}

// Función específica para obtener imágenes del banner de experiencias desde experiencias/bannerexperiencias
export async function getExperienciasBannerImages(): Promise<GalleryItem[]> {
  console.log('=== INICIO getExperienciasBannerImages ===');
  console.log('Storage disponible:', !!storage);
  
  try {
    // Intentar obtener imágenes de Firebase Storage desde experiencias/bannerexperiencias
    console.log('Creando referencia al storage...');
    const storageRef = ref(storage);
    const bannerRef = ref(storageRef, 'experiencias/bannerexperiencias');
    console.log('Banner ref creado:', bannerRef);
    console.log('Buscando en folder: experiencias/bannerexperiencias');
    
    console.log('Ejecutando listAll...');
    const result = await listAll(bannerRef);
    console.log('listAll completado:', result);
    
    const items = result.items;
    console.log('Items encontrados:', items);
    console.log('Archivos encontrados en bannerexperiencias:', items.length);
    
    if (items.length > 0) {
      console.log('Procesando URLs de imágenes del banner...');
      // Obtener URLs de descarga para todas las imágenes
      const imagePromises = items.map(async (item, index) => {
        console.log(`Procesando banner item ${index}:`, item.name);
        const url = await getDownloadURL(item);
        console.log(`URL obtenida para ${item.name}:`, url);
        
        // Identificar si es video o imagen
        const isVideo = isVideoFile(item.name);
        const isImage = isImageFile(item.name);
        const fileType = isVideo ? 'video' : (isImage ? 'image' : 'unknown');
        
        return {
          id: item.name,
          url: url,
          caption: `Banner Experiencias ${index + 1}`,
          category: 'experiencias-banner',
          order: index,
          type: fileType as 'image' | 'video' | 'unknown'
        };
      });
      
      console.log('Esperando todas las URLs del banner...');
      let images = await Promise.all(imagePromises);
      
      // Randomizar las imágenes del banner
      images = images.sort(() => Math.random() - 0.5);
      console.log('Imágenes del banner de experiencias randomizadas');
      
      console.log('Imágenes del banner de experiencias cargadas:', images.length);
      console.log('=== FIN getExperienciasBannerImages (Firebase) ===');
      return images;
    } else {
      console.log('No hay imágenes en experiencias/bannerexperiencias, usando imágenes de ejemplo para banner');
    }
  } catch (error) {
    console.log('Error en getExperienciasBannerImages:', error);
    console.log('Error details:', (error as Error).message);
    console.log('Error stack:', (error as Error).stack);
  }
  
  // Si hay error o no hay imágenes, usar imágenes de ejemplo para el banner
  console.log('Usando imágenes de ejemplo para banner de experiencias...');
  const bannerExampleImages = [
    {
      id: 'experiencias-banner1',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop',
      caption: 'Aventura en la Selva - Explora la naturaleza exuberante',
      category: 'experiencias-banner',
      order: 0,
      type: 'image' as const
    },
    {
      id: 'experiencias-banner2',
      url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop',
      caption: 'Buceo en Arrecifes - Descubre el mundo submarino',
      category: 'experiencias-banner',
      order: 1,
      type: 'image' as const
    },
    {
      id: 'experiencias-banner3',
      url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop',
      caption: 'Kayak en el Mar - Navegación por aguas cristalinas',
      category: 'experiencias-banner',
      order: 2,
      type: 'image' as const
    },
    {
      id: 'experiencias-banner4',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop',
      caption: 'Senderismo Tropical - Rutas por el corazón de la jungla',
      category: 'experiencias-banner',
      order: 3,
      type: 'image' as const
    },
    {
      id: 'experiencias-banner5',
      url: 'https://images.unsplash.com/photo-1519904981063-b0cf445d8f5e?w=1200&h=800&fit=crop',
      caption: 'Observación de Aves - Encuentra la fauna nativa',
      category: 'experiencias-banner',
      order: 4,
      type: 'image' as const
    },
    {
      id: 'experiencias-banner6',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop',
      caption: 'Noche Estrellada - Magia del Caribe nocturno',
      category: 'experiencias-banner',
      order: 5,
      type: 'image' as const
    }
  ];
  
  // Randomizar las imágenes de ejemplo para el banner
  const randomBannerImages = bannerExampleImages.sort(() => Math.random() - 0.5);
  console.log('Retornando imágenes de ejemplo para banner de experiencias randomizadas:', randomBannerImages.length);
  console.log('=== FIN getExperienciasBannerImages (Ejemplo) ===');
  return randomBannerImages;
}
