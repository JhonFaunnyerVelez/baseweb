import { getCached, setCache } from '../cache';
import type { Room } from '../../types';

export async function getRooms(): Promise<Room[]> {
  const cacheKey = 'all-rooms';
  const cached = getCached<Room[]>(cacheKey);
  if (cached) return cached;

  // Return empty array for now (Firebase disabled)
  const rooms: Room[] = [];
  setCache(cacheKey, rooms);
  return rooms;
}

export async function getRoomBySlug(slug: string): Promise<Room | null> {
  // Return null for now (Firebase disabled)
  return null;
}

export async function getFeaturedRooms(): Promise<Room[]> {
  // Return empty array for now (Firebase disabled)
  return [];
}
