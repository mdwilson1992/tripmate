'use client';

import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Globe, 
  Shield, 
  Smartphone, 
  Clock, 
  Heart 
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Recommendations',
    description: 'Get personalized suggestions based on your preferences and travel history.'
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Access to thousands of destinations, hotels, and activities worldwide.'
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Your data is protected with enterprise-grade security and encryption.'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Plan your trips on any device with our responsive, intuitive interface.'
  },
  {
    icon: Clock,
    title: 'Real-Time Updates',
    description: 'Get instant notifications about price changes and availability updates.'
  },
  {
    icon: Heart,
    title: 'Personalized Experience',
    description: 'Create custom itineraries that match your unique travel style.'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose TripMate?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge technology with travel expertise to make your 
            trip planning effortless and enjoyable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-3 w-fit mb-6">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
