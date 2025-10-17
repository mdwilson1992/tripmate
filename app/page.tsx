'use client';

import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import TripPlanningWizard from '@/components/wizard/TripPlanningWizard';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <TripPlanningWizard />
    </main>
  );
}