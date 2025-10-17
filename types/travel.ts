export interface Flight {
  id: string;
  airline: string;
  departureTime: string;
  arrivalTime: string;
  departureAirport: string;
  arrivalAirport: string;
  duration: string;
  stops: number;
  price: number;
  class: 'Economy' | 'Premium Economy' | 'Business' | 'First Class';
  aircraft: string;
  baggage: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Hotel' | 'Airbnb' | 'Hostel' | 'Resort';
  price: number;
  rating: number;
  location: string;
  amenities: string[];
  images: string[];
  checkIn: string;
  checkOut: string;
  description: string;
}

export interface Activity {
  id: string;
  name: string;
  category: 'Culture' | 'Adventure' | 'Food' | 'Nightlife' | 'Relaxation';
  price: number;
  duration: string;
  rating: number;
  location: string;
  description: string;
  images: string[];
  availability: string[];
  maxParticipants: number;
}

export interface TripPreferences {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  flightClass: Flight['class'];
  flexibleDates: boolean;
  preferredAirlines: string[];
  directFlightsOnly: boolean;
  accommodationBudget: 'Budget' | 'Mid-range' | 'Luxury';
  accommodationType: Accommodation['type'];
  preferredAmenities: string[];
  activityCategories: Activity['category'][];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  location?: string;
  bio?: string;
  preferences?: {
    notifications: boolean;
    newsletter: boolean;
    language: string;
    theme: string;
  };
}

export interface TripItem {
  type: 'flight' | 'accommodation' | 'activity';
  data: Flight | Accommodation | Activity;
  addedAt: string;
}

export interface Trip {
  id: string;
  userId: string;
  preferences: TripPreferences;
  items: TripItem[];
  createdAt: string;
  updatedAt: string;
}
