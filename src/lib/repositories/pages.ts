import type { PageContent } from '../../types';

export async function getPageContent(slug: string): Promise<PageContent | null> {
  // Return null for now (Firebase disabled)
  return null;
}

export async function getAllPages(): Promise<PageContent[]> {
  // Return empty array for now (Firebase disabled)
  return [];
}
