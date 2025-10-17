'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MapPin, 
  Calendar, 
  Users, 
  Plane, 
  Home, 
  Activity,
  Edit3,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useTripStore } from '@/lib/store/tripStore';
import { TripPreferences } from '@/types/travel';

export default function Step5Review() {
  const { preferences, setCurrentStep, addTripItem, selectedItems, closeWizard } = useTripStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handleAddToDashboard = async () => {
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add some sample items to the dashboard
    const sampleFlight = {
      type: 'flight' as const,
      data: {
        id: 'sample-flight-1',
        airline: 'Delta Airlines',
        departureTime: '08:30',
        arrivalTime: '11:45',
        departureAirport: 'JFK',
        arrivalAirport: 'LAX',
        duration: '5h 15m',
        stops: 0,
        price: 299,
        class: preferences.flightClass || 'Economy',
        aircraft: 'Boeing 737',
        baggage: '1 carry-on, 1 personal item'
      },
      addedAt: new Date().toISOString()
    };

    const sampleAccommodation = {
      type: 'accommodation' as const,
      data: {
        id: 'sample-accommodation-1',
        name: 'The Beverly Hills Hotel',
        type: preferences.accommodationType || 'Hotel',
        price: 450,
        rating: 4.8,
        location: preferences.destination || 'Los Angeles, CA',
        amenities: ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant'],
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500'],
        checkIn: '15:00',
        checkOut: '11:00',
        description: 'Iconic luxury hotel with legendary service and stunning grounds.'
      },
      addedAt: new Date().toISOString()
    };

    const sampleActivity = {
      type: 'activity' as const,
      data: {
        id: 'sample-activity-1',
        name: 'Hollywood Walk of Fame Tour',
        category: 'Culture' as const,
        price: 45,
        duration: '2 hours',
        rating: 4.3,
        location: 'Hollywood, CA',
        description: 'Guided tour of the famous Hollywood Walk of Fame with celebrity stories.',
        images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'],
        availability: ['09:00', '11:00', '14:00', '16:00'],
        maxParticipants: 20
      },
      addedAt: new Date().toISOString()
    };

    addTripItem(sampleFlight);
    addTripItem(sampleAccommodation);
    addTripItem(sampleActivity);

    setIsProcessing(false);
    closeWizard();
    
    // Redirect to dashboard
    router.push('/dashboard');
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Review Your Trip Preferences
        </h3>
        <p className="text-gray-600">
          Review your selections and add them to your dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trip Details */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                Trip Details
              </h4>
              <button
                onClick={() => goToStep(1)}
                className="text-blue-600 hover:text-blue-700 flex items-center text-sm cursor-pointer"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <MapPin className="w-4 h-4 mr-3 text-gray-400" />
                <span>{preferences.destination || 'Not specified'}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Calendar className="w-4 h-4 mr-3 text-gray-400" />
                <span>
                  {preferences.startDate || 'Not specified'} - {preferences.endDate || 'Not specified'}
                </span>
              </div>
              <div className="flex items-center text-gray-700">
                <Users className="w-4 h-4 mr-3 text-gray-400" />
                <span>{preferences.travelers || 1} traveler(s)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <Plane className="w-5 h-5 mr-2 text-blue-600" />
                Flight Preferences
              </h4>
              <button
                onClick={() => goToStep(2)}
                className="text-blue-600 hover:text-blue-700 flex items-center text-sm cursor-pointer"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <span className="font-medium mr-2">Class:</span>
                <span>{preferences.flightClass || 'Economy'}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-medium mr-2">Flexible Dates:</span>
                <span>{preferences.flexibleDates ? 'Yes' : 'No'}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-medium mr-2">Direct Flights Only:</span>
                <span>{preferences.directFlightsOnly ? 'Yes' : 'No'}</span>
              </div>
              {preferences.preferredAirlines && preferences.preferredAirlines.length > 0 && (
                <div className="text-gray-700">
                  <span className="font-medium mr-2">Preferred Airlines:</span>
                  <span>{preferences.preferredAirlines.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Accommodation & Activities */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <Home className="w-5 h-5 mr-2 text-blue-600" />
                Accommodation
              </h4>
              <button
                onClick={() => goToStep(3)}
                className="text-blue-600 hover:text-blue-700 flex items-center text-sm cursor-pointer"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <span className="font-medium mr-2">Budget:</span>
                <span>{preferences.accommodationBudget || 'Not specified'}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-medium mr-2">Type:</span>
                <span>{preferences.accommodationType || 'Not specified'}</span>
              </div>
              {preferences.preferredAmenities && preferences.preferredAmenities.length > 0 && (
                <div className="text-gray-700">
                  <span className="font-medium mr-2">Amenities:</span>
                  <span>{preferences.preferredAmenities.join(', ')}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-600" />
                Activities
              </h4>
              <button
                onClick={() => goToStep(4)}
                className="text-blue-600 hover:text-blue-700 flex items-center text-sm cursor-pointer"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              {preferences.activityCategories && preferences.activityCategories.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {preferences.activityCategories.map((category) => (
                    <span
                      key={category}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-gray-500">No categories selected</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => goToStep(1)}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Start Over
        </button>
        <button
          onClick={handleAddToDashboard}
          disabled={isProcessing}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center cursor-pointer"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Adding to Dashboard...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5 mr-2" />
              Add to Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
