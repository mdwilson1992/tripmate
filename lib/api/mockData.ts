import { Flight, Accommodation, Activity } from '@/types/travel';

export const mockFlights: Flight[] = [
  {
    id: 'f1',
    airline: 'Delta Airlines',
    departureTime: '08:30',
    arrivalTime: '11:45',
    departureAirport: 'JFK',
    arrivalAirport: 'LAX',
    duration: '5h 15m',
    stops: 0,
    price: 299,
    class: 'Economy',
    aircraft: 'Boeing 737',
    baggage: '1 carry-on, 1 personal item'
  },
  {
    id: 'f2',
    airline: 'American Airlines',
    departureTime: '14:20',
    arrivalTime: '17:35',
    departureAirport: 'JFK',
    arrivalAirport: 'LAX',
    duration: '5h 15m',
    stops: 0,
    price: 325,
    class: 'Economy',
    aircraft: 'Airbus A321',
    baggage: '1 carry-on, 1 personal item'
  },
  {
    id: 'f3',
    airline: 'United Airlines',
    departureTime: '09:15',
    arrivalTime: '14:30',
    departureAirport: 'JFK',
    arrivalAirport: 'LAX',
    duration: '6h 15m',
    stops: 1,
    price: 245,
    class: 'Economy',
    aircraft: 'Boeing 737',
    baggage: '1 carry-on, 1 personal item'
  },
  {
    id: 'f4',
    airline: 'JetBlue',
    departureTime: '16:45',
    arrivalTime: '20:00',
    departureAirport: 'JFK',
    arrivalAirport: 'LAX',
    duration: '5h 15m',
    stops: 0,
    price: 275,
    class: 'Economy',
    aircraft: 'Airbus A320',
    baggage: '1 carry-on, 1 personal item'
  },
  {
    id: 'f5',
    airline: 'Delta Airlines',
    departureTime: '10:00',
    arrivalTime: '13:15',
    departureAirport: 'JFK',
    arrivalAirport: 'LAX',
    duration: '5h 15m',
    stops: 0,
    price: 850,
    class: 'Business',
    aircraft: 'Boeing 737',
    baggage: '2 checked bags, 1 carry-on, 1 personal item'
  }
];

export const mockAccommodations: Accommodation[] = [
  {
    id: 'a1',
    name: 'The Beverly Hills Hotel',
    type: 'Hotel',
    price: 450,
    rating: 4.8,
    location: 'Beverly Hills, CA',
    amenities: ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Parking'],
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500'],
    checkIn: '15:00',
    checkOut: '11:00',
    description: 'Iconic luxury hotel with legendary service and stunning grounds.'
  },
  {
    id: 'a2',
    name: 'Downtown LA Loft',
    type: 'Airbnb',
    price: 180,
    rating: 4.6,
    location: 'Downtown LA, CA',
    amenities: ['WiFi', 'Kitchen', 'Workspace', 'Air Conditioning'],
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500'],
    checkIn: '15:00',
    checkOut: '11:00',
    description: 'Modern loft in the heart of downtown with amazing city views.'
  },
  {
    id: 'a3',
    name: 'Santa Monica Beach Resort',
    type: 'Resort',
    price: 320,
    rating: 4.7,
    location: 'Santa Monica, CA',
    amenities: ['WiFi', 'Pool', 'Beach Access', 'Gym', 'Restaurant', 'Spa'],
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500'],
    checkIn: '15:00',
    checkOut: '11:00',
    description: 'Beachfront resort with direct access to Santa Monica Beach.'
  },
  {
    id: 'a4',
    name: 'Hollywood Hostel',
    type: 'Hostel',
    price: 85,
    rating: 4.2,
    location: 'Hollywood, CA',
    amenities: ['WiFi', 'Shared Kitchen', 'Common Area', 'Laundry'],
    images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500'],
    checkIn: '14:00',
    checkOut: '11:00',
    description: 'Budget-friendly hostel in the heart of Hollywood.'
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'act1',
    name: 'Hollywood Walk of Fame Tour',
    category: 'Culture',
    price: 45,
    duration: '2 hours',
    rating: 4.3,
    location: 'Hollywood, CA',
    description: 'Guided tour of the famous Hollywood Walk of Fame with celebrity stories.',
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'],
    availability: ['09:00', '11:00', '14:00', '16:00'],
    maxParticipants: 20
  },
  {
    id: 'act2',
    name: 'Malibu Beach Surfing Lesson',
    category: 'Adventure',
    price: 120,
    duration: '3 hours',
    rating: 4.8,
    location: 'Malibu, CA',
    description: 'Learn to surf with professional instructors on beautiful Malibu beaches.',
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'],
    availability: ['08:00', '10:00', '14:00'],
    maxParticipants: 8
  },
  {
    id: 'act3',
    name: 'LA Food Tour',
    category: 'Food',
    price: 85,
    duration: '3.5 hours',
    rating: 4.7,
    location: 'Various LA neighborhoods',
    description: 'Explore LA\'s diverse food scene with local expert guides.',
    images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500'],
    availability: ['10:00', '14:00', '18:00'],
    maxParticipants: 12
  },
  {
    id: 'act4',
    name: 'Sunset Strip Nightlife Experience',
    category: 'Nightlife',
    price: 65,
    duration: '4 hours',
    rating: 4.4,
    location: 'West Hollywood, CA',
    description: 'Experience the legendary Sunset Strip with VIP access to top venues.',
    images: ['https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500'],
    availability: ['20:00'],
    maxParticipants: 15
  },
  {
    id: 'act5',
    name: 'Griffith Observatory & Hollywood Sign Hike',
    category: 'Adventure',
    price: 35,
    duration: '2.5 hours',
    rating: 4.9,
    location: 'Griffith Park, CA',
    description: 'Hike to the Hollywood Sign with panoramic views of LA.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500'],
    availability: ['08:00', '10:00', '14:00'],
    maxParticipants: 12
  },
  {
    id: 'act6',
    name: 'Venice Beach Yoga Session',
    category: 'Relaxation',
    price: 25,
    duration: '1 hour',
    rating: 4.5,
    location: 'Venice Beach, CA',
    description: 'Morning yoga session on the beach with ocean views.',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'],
    availability: ['07:00', '08:00', '18:00'],
    maxParticipants: 20
  }
];
