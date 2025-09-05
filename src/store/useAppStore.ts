'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppState, AppActions } from '@/types';

interface AppStore extends AppState, AppActions {}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      currentLocation: null,
      selectedState: 'CA', // Default to California
      isRecording: false,
      currentRecording: null,
      preferredLanguage: 'en',
      subscription: {
        plan: 'free',
        expiresAt: null,
      },
      isLoading: false,
      error: null,

      // User actions
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),

      // Location actions
      setCurrentLocation: (currentLocation) => set({ currentLocation }),
      setSelectedState: (selectedState) => set({ selectedState }),

      // Recording actions
      startRecording: () => {
        const now = Date.now();
        set({
          isRecording: true,
          currentRecording: {
            startTime: now,
            duration: 0,
            hasAudio: true,
            hasVideo: false,
          },
        });

        // Start duration counter
        const interval = setInterval(() => {
          const state = get();
          if (!state.isRecording) {
            clearInterval(interval);
            return;
          }
          
          const duration = Math.floor((Date.now() - now) / 1000);
          set({
            currentRecording: state.currentRecording ? {
              ...state.currentRecording,
              duration,
            } : null,
          });
        }, 1000);
      },

      stopRecording: () => {
        set({
          isRecording: false,
          currentRecording: null,
        });
      },

      // Settings actions
      setPreferredLanguage: (preferredLanguage) => set({ preferredLanguage }),
      setSubscription: (subscription) => set({ subscription }),

      // UI actions
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'rightsguard-app-store',
      storage: createJSONStorage(() => localStorage),
      // Only persist certain fields for privacy
      partialize: (state) => ({
        selectedState: state.selectedState,
        preferredLanguage: state.preferredLanguage,
        subscription: state.subscription,
      }),
    }
  )
);

// Convenience hooks for accessing specific parts of the store
export const useUser = () => useAppStore((state) => state.user);
export const useAuth = () => useAppStore((state) => ({
  isAuthenticated: state.isAuthenticated,
  setAuthenticated: state.setAuthenticated,
}));

export const useLocation = () => useAppStore((state) => ({
  currentLocation: state.currentLocation,
  selectedState: state.selectedState,
  setCurrentLocation: state.setCurrentLocation,
  setSelectedState: state.setSelectedState,
}));

export const useRecording = () => useAppStore((state) => ({
  isRecording: state.isRecording,
  currentRecording: state.currentRecording,
  startRecording: state.startRecording,
  stopRecording: state.stopRecording,
}));

export const useSettings = () => useAppStore((state) => ({
  preferredLanguage: state.preferredLanguage,
  subscription: state.subscription,
  setPreferredLanguage: state.setPreferredLanguage,
  setSubscription: state.setSubscription,
}));

export const useUI = () => useAppStore((state) => ({
  isLoading: state.isLoading,
  error: state.error,
  setLoading: state.setLoading,
  setError: state.setError,
  clearError: state.clearError,
}));

// Action hooks for easier access
export const useAppActions = () => useAppStore((state) => ({
  setUser: state.setUser,
  setAuthenticated: state.setAuthenticated,
  setCurrentLocation: state.setCurrentLocation,
  setSelectedState: state.setSelectedState,
  startRecording: state.startRecording,
  stopRecording: state.stopRecording,
  setPreferredLanguage: state.setPreferredLanguage,
  setSubscription: state.setSubscription,
  setLoading: state.setLoading,
  setError: state.setError,
  clearError: state.clearError,
}));

