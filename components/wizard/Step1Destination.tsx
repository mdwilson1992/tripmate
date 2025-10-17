'use client';

import { useState } from 'react';
import { MapPin, Calendar, Users } from 'lucide-react';
import { useTripStore } from '@/lib/store/tripStore';
import { TripPreferences } from '@/types/travel';

const popularDestinations = [
  'Los Angeles, CA',
  'New York, NY',
  'Miami, FL',
  'San Francisco, CA',
  'Las Vegas, NV',
  'Chicago, IL',
  'Seattle, WA',
  'Boston, MA',
  'Orlando, FL',
  'Denver, CO'
];

export default function Step1Destination() {
  const { preferences, setPreferences } = useTripStore();
  const [destination, setDestination] = useState(preferences.destination || '');
  const [startDate, setStartDate] = useState(preferences.startDate || '');
  const [endDate, setEndDate] = useState(preferences.endDate || '');
  const [travelers, setTravelers] = useState(preferences.travelers || 1);


  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Where would you like to go?
        </h3>
        <p className="text-gray-600">
          Tell us your destination and travel dates to get started
        </p>
      </div>

      <div className="space-y-6">
        {/* Destination */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-2" />
            Destination
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter your destination"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            list="destinations"
          />
          <datalist id="destinations">
            {popularDestinations.map((dest) => (
              <option key={dest} value={dest} />
            ))}
          </datalist>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Travelers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Users className="w-4 h-4 inline mr-2" />
            Number of Travelers
          </label>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setTravelers(Math.max(1, travelers - 1))}
              className="w-10 h-10 rounded-full border-2 border-gray-300 bg-white text-gray-700 flex items-center justify-center hover:bg-gray-50 hover:border-gray-400 font-semibold cursor-pointer"
            >
              -
            </button>
            <span className="text-xl font-semibold min-w-[2rem] text-center text-gray-900">
              {travelers}
            </span>
            <button
              onClick={() => setTravelers(travelers + 1)}
              className="w-10 h-10 rounded-full border-2 border-gray-300 bg-white text-gray-700 flex items-center justify-center hover:bg-gray-50 hover:border-gray-400 font-semibold cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
