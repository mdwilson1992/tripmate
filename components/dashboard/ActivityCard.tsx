'use client';

import { Activity, Star, MapPin, DollarSign, Clock, X, Users } from 'lucide-react';
import { Activity as ActivityType } from '@/types/travel';
import { useTripStore } from '@/lib/store/tripStore';

interface ActivityCardProps {
  activity: ActivityType;
}

const categoryColors = {
  Culture: 'bg-purple-100 text-purple-800',
  Adventure: 'bg-green-100 text-green-800',
  Food: 'bg-orange-100 text-orange-800',
  Nightlife: 'bg-indigo-100 text-indigo-800',
  Relaxation: 'bg-blue-100 text-blue-800'
};

export default function ActivityCard({ activity }: ActivityCardProps) {
  const removeTripItem = useTripStore(state => state.removeTripItem);

  const handleRemove = () => {
    removeTripItem(activity.id);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={activity.images[0] || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'}
          alt={activity.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={handleRemove}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-400 hover:text-red-500 rounded-full p-2 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-medium ${categoryColors[activity.category]}`}>
          {activity.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">
            {activity.name}
          </h3>
          <div className="flex items-center space-x-1 ml-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{activity.rating}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{activity.location}</span>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {activity.description}
        </p>

        {/* Activity Details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{activity.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Up to {activity.maxParticipants} people</span>
          </div>
        </div>

        {/* Available Times */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Available Times:</h4>
          <div className="flex flex-wrap gap-2">
            {activity.availability.slice(0, 3).map((time) => (
              <span
                key={time}
                className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
              >
                {time}
              </span>
            ))}
            {activity.availability.length > 3 && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                +{activity.availability.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-start pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-lg font-bold text-green-600">${activity.price}</span>
            <span className="text-sm text-gray-500">/person</span>
          </div>
          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer ml-8">
            Book Activity
          </button>
        </div>
      </div>
    </div>
  );
}
