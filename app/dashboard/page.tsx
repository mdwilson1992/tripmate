'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTripStore } from '@/lib/store/tripStore';
import { useAuth } from '@/lib/auth/authContext';
import { Flight, Accommodation, Activity as ActivityType } from '@/types/travel';
import { 
  Plus, 
  Plane, 
  Home, 
  Activity, 
  Download,
  Share2
} from 'lucide-react';
import FlightCard from '@/components/dashboard/FlightCard';
import AccommodationCard from '@/components/dashboard/AccommodationCard';
import ActivityCard from '@/components/dashboard/ActivityCard';
import TripPlanningWizard from '@/components/wizard/TripPlanningWizard';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { 
    selectedItems, 
    isAuthenticated, 
    openWizard,
    resetTrip 
  } = useTripStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/signin');
    }
  }, [isAuthenticated, router]);


  const handlePlanNewTrip = () => {
    resetTrip();
    openWizard();
  };

  const flights = selectedItems.filter(item => item.type === 'flight');
  const accommodations = selectedItems.filter(item => item.type === 'accommodation');
  const activities = selectedItems.filter(item => item.type === 'activity');

  const EmptyState = ({ 
    icon: Icon, 
    title, 
    description, 
    actionText,
    showButton = true
  }: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
    actionText: string;
    showButton?: boolean;
  }) => (
    <div className="bg-gray-50 rounded-lg p-6 text-center border-2 border-dashed border-gray-200">
      <div className="bg-gray-100 p-3 rounded-full w-fit mx-auto mb-4">
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{description}</p>
      {showButton && (
        <button
          onClick={handlePlanNewTrip}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-sm font-medium"
        >
          {actionText}
        </button>
      )}
    </div>
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h2>
          <p className="text-gray-600">
            Manage your trip planning and explore new destinations
          </p>
        </motion.div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={handlePlanNewTrip}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Plan New Trip</span>
            </button>
            
            {selectedItems.length > 0 && (
              <>
                <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 cursor-pointer shadow-md hover:shadow-lg">
                  <Download className="w-5 h-5" />
                  <span>Download Itinerary</span>
                </button>
                
                <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2 cursor-pointer shadow-md hover:shadow-lg">
                  <Share2 className="w-5 h-5" />
                  <span>Share Trip</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Trip Items Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Your Trip Planning</h2>
          <p className="text-gray-600 text-center">Organize your flights, accommodations, and activities</p>
        </div>

        {/* Trip Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Flights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg border border-blue-100 p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-center space-x-2 mb-6 pb-4 border-b border-blue-100">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Plane className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Flights</h3>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {flights.length}
              </span>
            </div>
            
            {flights.length > 0 ? (
              <div className="space-y-4">
                {flights.map((item) => (
                  <FlightCard key={item.data.id} flight={item.data as Flight} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Plane}
                title="No flights selected"
                description="Add flights to your trip by planning a new trip"
                actionText="Plan Trip"
                showButton={selectedItems.length > 0}
              />
            )}
          </motion.div>

          {/* Accommodations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg border border-green-100 p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-center space-x-2 mb-6 pb-4 border-b border-green-100">
              <div className="bg-green-100 p-2 rounded-lg">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Accommodations</h3>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {accommodations.length}
              </span>
            </div>
            
            {accommodations.length > 0 ? (
              <div className="space-y-4">
                {accommodations.map((item) => (
                  <AccommodationCard key={item.data.id} accommodation={item.data as Accommodation} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Home}
                title="No accommodations selected"
                description="Add hotels and stays to your trip by planning a new trip"
                actionText="Plan Trip"
                showButton={selectedItems.length > 0}
              />
            )}
          </motion.div>

          {/* Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg border border-purple-100 p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-center space-x-2 mb-6 pb-4 border-b border-purple-100">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Activities</h3>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                {activities.length}
              </span>
            </div>
            
            {activities.length > 0 ? (
              <div className="space-y-4">
                {activities.map((item) => (
                  <ActivityCard key={item.data.id} activity={item.data as ActivityType} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Activity}
                title="No activities selected"
                description="Add exciting activities and experiences to your trip"
                actionText="Plan Trip"
                showButton={selectedItems.length > 0}
              />
            )}
          </motion.div>
        </div>

        {/* Empty State for New Users */}
        {selectedItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center py-12"
          >
            <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-6 w-fit mx-auto mb-6">
                <Plane className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to plan your next adventure?
              </h3>
              <p className="text-gray-600 mb-8">
                Start planning your perfect trip with our AI-powered recommendations for flights, 
                accommodations, and activities.
              </p>
              <button
                onClick={handlePlanNewTrip}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Start Planning Your Trip
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Trip Planning Wizard Modal */}
      <TripPlanningWizard />
    </div>
  );
}
