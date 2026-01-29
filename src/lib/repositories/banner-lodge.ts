import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '../firebase';

export interface BannerLodgeData {
  id: string;
  bannerUrl: string;
  title?: string;
  subtitle?: string;
  description?: string;
  createdAt?: any;
  updatedAt?: any;
}

export async function getBannerLodgeData(): Promise<BannerLodgeData[]> {
  try {
    console.log('=== INICIO getBannerLodgeData ===');
    console.log('DB disponible:', !!db);
    
    const bannerLodgeRef = collection(db, 'bannerLodge');
    const q = query(bannerLodgeRef, limit(10)); // Limitar a 10 documentos
    const querySnapshot = await getDocs(q);
    
    console.log('Documentos bannerLodge encontrados:', querySnapshot.size);
    
    const bannerLodgeData: BannerLodgeData[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as Omit<BannerLodgeData, 'id'>;
      bannerLodgeData.push({
        id: doc.id,
        ...data
      });
      console.log('BannerLodge documento:', doc.id, 'bannerUrl:', data.bannerUrl);
    });
    
    console.log('=== FIN getBannerLodgeData ===');
    return bannerLodgeData;
  } catch (error) {
    console.error('Error en getBannerLodgeData:', error);
    return [];
  }
}

export async function getLodgeBanner(): Promise<BannerLodgeData | null> {
  try {
    const bannerLodgeData = await getBannerLodgeData();
    return bannerLodgeData.length > 0 ? bannerLodgeData[0] : null;
  } catch (error) {
    console.error('Error en getLodgeBanner:', error);
    return null;
  }
}
