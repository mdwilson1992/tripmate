import { Activity, TripPreferences } from '@/types/travel';
import { mockActivities } from './mockData';

export interface ActivitySearchParams {
  destination: string;
  startDate: string;
  endDate: string;
  categories: Activity['category'][];
  maxPrice?: number;
  maxParticipants?: number;
}

export const searchActivities = async (params: ActivitySearchParams): Promise<Activity[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  let results = [...mockActivities];

  // Filter by categories
  if (params.categories.length > 0) {
    results = results.filter(activity =>
      params.categories.includes(activity.category)
    );
  }

  // Filter by max price
  if (params.maxPrice) {
    results = results.filter(activity => activity.price <= params.maxPrice!);
  }

  // Filter by max participants
  if (params.maxParticipants) {
    results = results.filter(activity => 
      activity.maxParticipants >= params.maxParticipants!
    );
  }

  // Sort by rating (highest first)
  results.sort((a, b) => b.rating - a.rating);

  return results;
};

export const getActivityById = async (id: string): Promise<Activity | null> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockActivities.find(activity => activity.id === id) || null;
};
