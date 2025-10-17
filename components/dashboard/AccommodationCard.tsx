'use client';

import { Home, Star, MapPin, DollarSign, X, Wifi, Car, Waves } from 'lucide-react';
import { Accommodation } from '@/types/travel';
import { useTripStore } from '@/lib/store/tripStore';

interface AccommodationCardProps {
  accommodation: Accommodation;
}

const amenityIcons = {
  WiFi: Wifi,
  Pool: Waves,
  Parking: Car,
  // Add more as needed
};

export default function AccommodationCard({ accommodation }: AccommodationCardProps) {
  const removeTripItem = useTripStore(state => state.removeTripItem);

  const handleRemove = () => {
    removeTripItem(accommodation.id);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={accommodation.images[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500'}
          alt={accommodation.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={handleRemove}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-400 hover:text-red-500 rounded-full p-2 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-sm font-medium">
          {accommodation.type}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">
            {accommodation.name}
          </h3>
          <div className="flex items-center space-x-1 ml-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{accommodation.rating}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{accommodation.location}</span>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {accommodation.description}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {accommodation.amenities.slice(0, 4).map((amenity) => {
            const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
            return (
              <div key={amenity} className="flex items-center space-x-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                {IconComponent && <IconComponent className="w-3 h-3" />}
                <span>{amenity}</span>
              </div>
            );
          })}
          {accommodation.amenities.length > 4 && (
            <div className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
              +{accommodation.amenities.length - 4} more
            </div>
          )}
        </div>

        {/* Check-in/out times */}
        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <div>
            <span className="font-medium">Check-in:</span> {accommodation.checkIn}
          </div>
          <div>
            <span className="font-medium">Check-out:</span> {accommodation.checkOut}
          </div>
        </div>

        <div className="flex items-center justify-start pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-lg font-bold text-green-600">${accommodation.price}</span>
            <span className="text-sm text-gray-500">/night</span>
          </div>
          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer ml-8">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
