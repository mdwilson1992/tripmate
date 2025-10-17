'use client';

import { useTripStore } from '@/lib/store/tripStore';
import PlanningWizard from '@/components/shared/PlanningWizard';
import Step1Destination from './Step1Destination';
import Step2Flights from './Step2Flights';
import Step3Accommodation from './Step3Accommodation';
import Step4Activities from './Step4Activities';
import Step5Review from './Step5Review';

export default function TripPlanningWizard() {
  const { currentStep } = useTripStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Destination />;
      case 2:
        return <Step2Flights />;
      case 3:
        return <Step3Accommodation />;
      case 4:
        return <Step4Activities />;
      case 5:
        return <Step5Review />;
      default:
        return <Step1Destination />;
    }
  };

  return (
    <PlanningWizard>
      {renderStep()}
    </PlanningWizard>
  );
}
