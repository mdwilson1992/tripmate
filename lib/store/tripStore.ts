import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TripPreferences, TripItem, User } from '@/types/travel';

interface TripStore {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // Trip planning state
  currentStep: number;
  preferences: Partial<TripPreferences>;
  selectedItems: TripItem[];
  
  // UI state
  isWizardOpen: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setCurrentStep: (step: number) => void;
  setPreferences: (preferences: Partial<TripPreferences>) => void;
  addTripItem: (item: TripItem) => void;
  removeTripItem: (itemId: string) => void;
  clearTripItems: () => void;
  openWizard: () => void;
  closeWizard: () => void;
  setLoading: (loading: boolean) => void;
  resetTrip: () => void;
  logout: () => void;
}

export const useTripStore = create<TripStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      currentStep: 1,
      preferences: {},
      selectedItems: [],
      isWizardOpen: false,
      isLoading: false,

      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setPreferences: (preferences) => set((state) => ({ 
        preferences: { ...state.preferences, ...preferences } 
      })),
      addTripItem: (item) => set((state) => ({
        selectedItems: [...state.selectedItems, item]
      })),
      removeTripItem: (itemId) => set((state) => ({
        selectedItems: state.selectedItems.filter(item => item.data.id !== itemId)
      })),
      clearTripItems: () => set({ selectedItems: [] }),
      openWizard: () => set({ isWizardOpen: true, currentStep: 1 }),
      closeWizard: () => set({ isWizardOpen: false }),
      setLoading: (loading) => set({ isLoading: loading }),
      resetTrip: () => set({
        currentStep: 1,
        preferences: {},
        selectedItems: [],
        isWizardOpen: false,
        isLoading: false
      }),
      logout: () => {
        console.log('Zustand store logout called');
        set({
          user: null,
          isAuthenticated: false,
          currentStep: 1,
          preferences: {},
          selectedItems: [],
          isWizardOpen: false,
          isLoading: false
        });
        console.log('Zustand store logout completed');
      }
    }),
    {
      name: 'tripmate-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        selectedItems: state.selectedItems
      })
    }
  )
);
