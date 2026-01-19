import type { GalleryItem } from '../../types';
import { storage } from '../firebase';
import { ref, listAll, getDownloadURL } from 'firebase/storage';

export async function getGallery(section?: string): Promise<GalleryItem[]> {
  // Alert para depuración
  if (typeof window !== 'undefined') {
    alert('getGallery llamado con section: ' + section);
  }
  
  console.log('=== INICIO getGallery ===');
  console.log('Parámetro section:', section);
  console.log('Storage disponible:', !!storage);
  
  try {
    // Intentar obtener imágenes de Firebase Storage
    console.log('Creando referencia al storage...');
    const storageRef = ref(storage);
    console.log('Storage ref creado:', storageRef);
    
    const folderRef = section ? ref(storageRef, section) : storageRef;
    console.log('Folder ref creado:', folderRef);
    console.log('Buscando en folder:', section || 'root');
    
    console.log('Ejecutando listAll...');
    const result = await listAll(folderRef);
    console.log('listAll completado:', result);
    
    const items = result.items;
    console.log('Items encontrados:', items);
    console.log('Archivos encontrados en Storage:', items.length);
    
    if (items.length > 0) {
      console.log('Procesando URLs de imágenes...');
      // Obtener URLs de descarga para todas las imágenes
      const imagePromises = items.map(async (item, index) => {
        console.log(`Procesando item ${index}:`, item.name);
        const url = await getDownloadURL(item);
        console.log(`URL obtenida para ${item.name}:`, url);
        return {
          id: item.name,
          url: url,
          caption: `Imagen ${index + 1} de ${section}`,
          category: section || 'general',
          order: index
        };
      });
      
      console.log('Esperando todas las URLs...');
      const images = await Promise.all(imagePromises);
      console.log('Imágenes de Firebase cargadas:', images.length);
      console.log('=== FIN getGallery (Firebase) ===');
      return images;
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
        caption: 'Santuario del Descanso - Suite para 2 personas con balcón privado y aire acondicionado',
        category: 'alojamiento',
        order: 0
      },
      {
        id: '2',
        url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=1000&fit=crop',
        caption: 'Nido Familiar - Habitación triple con balcón privado y vistas al jardín tropical',
        category: 'alojamiento',
        order: 1
      },
      {
        id: '3',
        url: 'https://images.unsplash.com/photo-1611892440177-4f10e561b7b3?w=800&h=600&fit=crop',
        caption: 'Refugio del Sol - Espacio acogedor con balcón privado y ventilación natural',
        category: 'alojamiento',
        order: 2
      },
      {
        id: '4',
        url: 'https://images.unsplash.com/photo-1520250497571-114f2f736dcc?w=800&h=900&fit=crop',
        caption: 'Terraza Tropical - Balcón privado con hamacas y vistas al Caribe',
        category: 'alojamiento',
        order: 3
      },
      {
        id: '5',
        url: 'https://images.unsplash.com/photo-1445019980597-a93c956c562a?w=800&h=600&fit=crop',
        caption: 'Espacio Compartido - Ideal para grupos con balcón privado amplio',
        category: 'alojamiento',
        order: 4
      },
      {
        id: '6',
        url: 'https://images.unsplash.com/photo-1571003123894-1f05e4d370b4?w=800&h=700&fit=crop',
        caption: 'Paraíso Acuático - Con balcón privado y acceso a piscina',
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
