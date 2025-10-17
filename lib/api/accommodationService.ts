import { Accommodation, TripPreferences } from '@/types/travel';
import { mockAccommodations } from './mockData';

export interface AccommodationSearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  travelers: number;
  budget: 'Budget' | 'Mid-range' | 'Luxury';
  type: Accommodation['type'];
  amenities: string[];
}

export const searchAccommodations = async (params: AccommodationSearchParams): Promise<Accommodation[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  let results = [...mockAccommodations];

  // Filter by type
  if (params.type) {
    results = results.filter(accommodation => accommodation.type === params.type);
  }

  // Filter by budget
  if (params.budget) {
    const budgetRanges = {
      'Budget': { min: 0, max: 150 },
      'Mid-range': { min: 150, max: 300 },
      'Luxury': { min: 300, max: Infinity }
    };
    
    const range = budgetRanges[params.budget];
    results = results.filter(accommodation => 
      accommodation.price >= range.min && accommodation.price <= range.max
    );
  }

  // Filter by amenities
  if (params.amenities.length > 0) {
    results = results.filter(accommodation =>
      params.amenities.every(amenity =>
        accommodation.amenities.some(accAmenity =>
          accAmenity.toLowerCase().includes(amenity.toLowerCase())
        )
      )
    );
  }

  // Sort by rating (highest first)
  results.sort((a, b) => b.rating - a.rating);

  return results;
};

export const getAccommodationById = async (id: string): Promise<Accommodation | null> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockAccommodations.find(accommodation => accommodation.id === id) || null;
};
