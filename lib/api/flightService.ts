import { Flight, TripPreferences } from '@/types/travel';
import { mockFlights } from './mockData';

export interface FlightSearchParams {
  destination: string;
  departureDate: string;
  returnDate?: string;
  travelers: number;
  class: Flight['class'];
  flexibleDates: boolean;
  preferredAirlines: string[];
  directFlightsOnly: boolean;
}

export const searchFlights = async (params: FlightSearchParams): Promise<Flight[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  let results = [...mockFlights];

  // Filter by class
  results = results.filter(flight => flight.class === params.class);

  // Filter by direct flights only
  if (params.directFlightsOnly) {
    results = results.filter(flight => flight.stops === 0);
  }

  // Filter by preferred airlines
  if (params.preferredAirlines.length > 0) {
    results = results.filter(flight => 
      params.preferredAirlines.some(airline => 
        flight.airline.toLowerCase().includes(airline.toLowerCase())
      )
    );
  }

  // Sort by price (lowest first)
  results.sort((a, b) => a.price - b.price);

  return results;
};

export const getFlightById = async (id: string): Promise<Flight | null> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockFlights.find(flight => flight.id === id) || null;
};
