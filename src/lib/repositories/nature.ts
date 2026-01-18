import type { NatureItem } from '../../types';

export async function getNatureItems(): Promise<NatureItem[]> {
  // Return empty array for now (Firebase disabled)
  return [];
}

export async function getNatureByCategory(category: 'fauna' | 'flora'): Promise<NatureItem[]> {
  // Return empty array for now (Firebase disabled)
  return [];
}
