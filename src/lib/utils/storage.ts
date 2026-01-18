import { storage } from '../firebase';
import { ref, getDownloadURL } from 'firebase/storage';

export async function getVideoBannerUrl(): Promise<string | null> {
  try {
    // Try to get video-banner.mp4 from banner folder
    const videoRef = ref(storage, 'banner/video-banner.mp4');
    const url = await getDownloadURL(videoRef);
    return url;
  } catch (error) {
    console.error('Error fetching video banner:', error);
    // Try webm as fallback
    try {
      const webmRef = ref(storage, 'banner/video-banner.webm');
      return await getDownloadURL(webmRef);
    } catch (webmError) {
      console.error('Error fetching webm video banner:', webmError);
      return null;
    }
  }
}

export async function getStorageUrl(path: string): Promise<string | null> {
  try {
    const fileRef = ref(storage, path);
    return await getDownloadURL(fileRef);
  } catch (error) {
    console.error(`Error fetching storage URL for ${path}:`, error);
    return null;
  }
}
