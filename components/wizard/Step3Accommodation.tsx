'use client';

import { useState } from 'react';
import { Home, Star, Check } from 'lucide-react';
import { useTripStore } from '@/lib/store/tripStore';
import { Accommodation } from '@/types/travel';

const budgetTiers = [
  { value: 'Budget', label: 'Budget', description: 'Under $150/night', icon: '💰' },
  { value: 'Mid-range', label: 'Mid-range', description: '$150 - $300/night', icon: '⭐' },
  { value: 'Luxury', label: 'Luxury', description: '$300+/night', icon: '👑' }
] as const;

const accommodationTypes: Accommodation['type'][] = [
  'Hotel',
  'Airbnb',
  'Hostel',
  'Resort'
];

const amenities = [
  'WiFi',
  'Pool',
  'Gym',
  'Spa',
  'Restaurant',
  'Parking',
  'Kitchen',
  'Air Conditioning',
  'Workspace',
  'Beach Access',
  'Laundry',
  'Room Service'
];

export default function Step3Accommodation() {
  const { preferences, setPreferences } = useTripStore();
  const [accommodationBudget, setAccommodationBudget] = useState<'Budget' | 'Mid-range' | 'Luxury'>(
    preferences.accommodationBudget || 'Mid-range'
  );
  const [accommodationType, setAccommodationType] = useState<Accommodation['type']>(
    preferences.accommodationType || 'Hotel'
  );
  const [preferredAmenities, setPreferredAmenities] = useState<string[]>(
    preferences.preferredAmenities || []
  );


  const toggleAmenity = (amenity: string) => {
    setPreferredAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Accommodation Preferences
        </h3>
        <p className="text-gray-600">
          Choose your preferred accommodation type and amenities
        </p>
      </div>

      <div className="space-y-6">
        {/* Budget Tier */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Star className="w-4 h-4 inline mr-2" />
            Budget Range
          </label>
          <div className="space-y-3">
            {budgetTiers.map((tier) => (
              <button
                key={tier.value}
                onClick={() => setAccommodationBudget(tier.value)}
                className={`w-full p-4 rounded-lg border-2 transition-colors text-left font-medium cursor-pointer ${
                  accommodationBudget === tier.value
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{tier.icon}</span>
                  <div>
                    <div className="font-semibold">{tier.label}</div>
                    <div className="text-sm text-gray-500">{tier.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Accommodation Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Home className="w-4 h-4 inline mr-2" />
            Accommodation Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            {accommodationTypes.map((type) => (
              <button
                key={type}
                onClick={() => setAccommodationType(type)}
                className={`p-3 rounded-lg border-2 transition-colors font-medium cursor-pointer ${
                  accommodationType === type
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferred Amenities (Optional)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {amenities.map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-between font-medium cursor-pointer ${
                  preferredAmenities.includes(amenity)
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <span>{amenity}</span>
                {preferredAmenities.includes(amenity) && (
                  <Check className="w-4 h-4" />
                )}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Select amenities that are important to you. Leave empty to see all options.
          </p>
        </div>
      </div>

    </div>
  );
}
