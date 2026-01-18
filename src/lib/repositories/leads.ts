import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { COLLECTIONS } from '../constants';
import type { Lead } from '../../types';

export async function createLead(formData: Omit<Lead, 'createdAt'>): Promise<boolean> {
  try {
    if (formData.honeypot) {
      console.warn('Honeypot field filled, possible spam');
      return false;
    }

    const leadData = {
      ...formData,
      createdAt: serverTimestamp(),
    };

    await addDoc(collection(db, COLLECTIONS.leads), leadData);
    return true;
  } catch (error) {
    console.error('Error creating lead:', error);
    return false;
  }
}
