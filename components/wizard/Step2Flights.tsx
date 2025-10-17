'use client';

import { useState } from 'react';
import { Plane, Calendar, Users, Check } from 'lucide-react';
import { useTripStore } from '@/lib/store/tripStore';
import { Flight } from '@/types/travel';

const flightClasses: Flight['class'][] = [
  'Economy',
  'Premium Economy',
  'Business',
  'First Class'
];

const popularAirlines = [
  'Delta Airlines',
  'American Airlines',
  'United Airlines',
  'JetBlue',
  'Southwest',
  'Alaska Airlines'
];

export default function Step2Flights() {
  const { preferences, setPreferences } = useTripStore();
  const [flightClass, setFlightClass] = useState<Flight['class']>(
    preferences.flightClass || 'Economy'
  );
  const [flexibleDates, setFlexibleDates] = useState(
    preferences.flexibleDates || false
  );
  const [preferredAirlines, setPreferredAirlines] = useState<string[]>(
    preferences.preferredAirlines || []
  );
  const [directFlightsOnly, setDirectFlightsOnly] = useState(
    preferences.directFlightsOnly || false
  );


  const toggleAirline = (airline: string) => {
    setPreferredAirlines(prev =>
      prev.includes(airline)
        ? prev.filter(a => a !== airline)
        : [...prev, airline]
    );
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Flight Preferences
        </h3>
        <p className="text-gray-600">
          Tell us about your flight preferences and we&apos;ll find the best options
        </p>
      </div>

      <div className="space-y-6">
        {/* Flight Class */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Plane className="w-4 h-4 inline mr-2" />
            Flight Class
          </label>
          <div className="grid grid-cols-2 gap-3">
            {flightClasses.map((className) => (
              <button
                key={className}
                onClick={() => setFlightClass(className)}
                className={`p-3 rounded-lg border-2 transition-colors font-medium cursor-pointer ${
                  flightClass === className
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {className}
              </button>
            ))}
          </div>
        </div>

        {/* Flexible Dates */}
        <div>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={flexibleDates}
              onChange={(e) => setFlexibleDates(e.target.checked)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">
                <Calendar className="w-4 h-4 inline mr-2" />
                Flexible Dates
              </span>
              <p className="text-xs text-gray-500">
                Allow date changes for better prices
              </p>
            </div>
          </label>
        </div>

        {/* Direct Flights Only */}
        <div>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={directFlightsOnly}
              onChange={(e) => setDirectFlightsOnly(e.target.checked)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">
                <Plane className="w-4 h-4 inline mr-2" />
                Direct Flights Only
              </span>
              <p className="text-xs text-gray-500">
                Exclude flights with stops or layovers
              </p>
            </div>
          </label>
        </div>

        {/* Preferred Airlines */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferred Airlines (Optional)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {popularAirlines.map((airline) => (
              <button
                key={airline}
                onClick={() => toggleAirline(airline)}
                className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-between font-medium cursor-pointer ${
                  preferredAirlines.includes(airline)
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <span>{airline}</span>
                {preferredAirlines.includes(airline) && (
                  <Check className="w-4 h-4" />
                )}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Select airlines you prefer. Leave empty to search all airlines.
          </p>
        </div>
      </div>

    </div>
  );
}
