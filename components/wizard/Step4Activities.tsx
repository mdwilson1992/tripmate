'use client';

import { useState } from 'react';
import { Activity, Check, DollarSign, Clock } from 'lucide-react';
import { useTripStore } from '@/lib/store/tripStore';
import { Activity as ActivityType } from '@/types/travel';

const activityCategories: ActivityType['category'][] = [
  'Culture',
  'Adventure',
  'Food',
  'Nightlife',
  'Relaxation'
];

const categoryIcons = {
  Culture: '🏛️',
  Adventure: '🏔️',
  Food: '🍽️',
  Nightlife: '🌃',
  Relaxation: '🧘'
};

export default function Step4Activities() {
  const { preferences, setPreferences } = useTripStore();
  const [activityCategories, setActivityCategories] = useState<ActivityType['category'][]>(
    preferences.activityCategories || []
  );
  const [maxBudget, setMaxBudget] = useState(200);


  const toggleCategory = (category: ActivityType['category']) => {
    setActivityCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Activities & Experiences
        </h3>
        <p className="text-gray-600">
          What kind of experiences are you looking for during your trip?
        </p>
      </div>

      <div className="space-y-6">
        {/* Activity Categories */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Activity className="w-4 h-4 inline mr-2" />
            Activity Categories
          </label>
          <div className="grid grid-cols-1 gap-3">
            {activityCategories.map((category) => (
              <button
                key={category}
                onClick={() => toggleCategory(category)}
                className={`p-4 rounded-lg border-2 transition-colors flex items-center justify-between font-medium cursor-pointer ${
                  activityCategories.includes(category)
                    ? 'border-blue-500 bg-blue-100 text-blue-800 shadow-sm'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{categoryIcons[category]}</span>
                  <div>
                    <div className="font-semibold">{category}</div>
                    <div className="text-sm text-gray-500">
                      {category === 'Culture' && 'Museums, historical sites, local traditions'}
                      {category === 'Adventure' && 'Hiking, water sports, outdoor activities'}
                      {category === 'Food' && 'Local cuisine, food tours, cooking classes'}
                      {category === 'Nightlife' && 'Bars, clubs, evening entertainment'}
                      {category === 'Relaxation' && 'Spas, beaches, wellness activities'}
                    </div>
                  </div>
                </div>
                {activityCategories.includes(category) && (
                  <Check className="w-5 h-5" />
                )}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Select the types of activities you&apos;re interested in. You can choose multiple categories.
          </p>
        </div>

        {/* Budget Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <DollarSign className="w-4 h-4 inline mr-2" />
            Maximum Budget per Activity
          </label>
          <div className="space-y-3">
            <div className="relative">
              <input
                type="range"
                min="50"
                max="500"
                step="25"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>$50</span>
                <span className="font-semibold">${maxBudget}</span>
                <span>$500</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Activities Preview */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">
            <Clock className="w-4 h-4 inline mr-2" />
            Popular Activities in {preferences.destination || 'Your Destination'}
          </h4>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 gap-3">
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-semibold text-gray-900">Hollywood Walk of Fame Tour</h5>
                    <p className="text-sm text-gray-600">Culture • 2 hours • $45</p>
                  </div>
                  <span className="text-green-600 font-semibold">4.3★</span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-semibold text-gray-900">Malibu Beach Surfing Lesson</h5>
                    <p className="text-sm text-gray-600">Adventure • 3 hours • $120</p>
                  </div>
                  <span className="text-green-600 font-semibold">4.8★</span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-semibold text-gray-900">LA Food Tour</h5>
                    <p className="text-sm text-gray-600">Food • 3.5 hours • $85</p>
                  </div>
                  <span className="text-green-600 font-semibold">4.7★</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              We&apos;ll show you personalized recommendations based on your preferences
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
