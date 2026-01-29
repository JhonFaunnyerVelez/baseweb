import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '../firebase';

export interface InicioData {
  id: string;
  bannerUrl: string;
  title?: string;
  subtitle?: string;
  description?: string;
  createdAt?: any;
  updatedAt?: any;
}

export async function getInicioData(): Promise<InicioData[]> {
  try {
    console.log('=== INICIO getInicioData ===');
    console.log('DB disponible:', !!db);
    
    const inicioRef = collection(db, 'inicio');
    const q = query(inicioRef, limit(10)); // Limitar a 10 documentos
    const querySnapshot = await getDocs(q);
    
    console.log('Documentos encontrados:', querySnapshot.size);
    
    const inicioData: InicioData[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as Omit<InicioData, 'id'>;
      inicioData.push({
        id: doc.id,
        ...data
      });
      console.log('Documento:', doc.id, 'bannerUrl:', data.bannerUrl);
    });
    
    console.log('=== FIN getInicioData ===');
    return inicioData;
  } catch (error) {
    console.error('Error en getInicioData:', error);
    return [];
  }
}

export async function getMainBanner(): Promise<InicioData | null> {
  try {
    const inicioData = await getInicioData();
    return inicioData.length > 0 ? inicioData[0] : null;
  } catch (error) {
    console.error('Error en getMainBanner:', error);
    return null;
  }
}
