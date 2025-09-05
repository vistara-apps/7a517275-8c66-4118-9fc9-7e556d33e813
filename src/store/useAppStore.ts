import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  Incident, 
  LocationData, 
  SubscriptionStatus, 
  NotificationConfig,
  TrustedContact,
  RightsGuide
} from '@/types';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // Location and state
  currentLocation: LocationData | null;
  selectedState: string;
  
  // Recording state
  isRecording: boolean;
  currentIncident: Incident | null;
  recordingStartTime: number | null;
  
  // Subscription and features
  subscription: SubscriptionStatus;
  
  // Notifications
  notifications: NotificationConfig;
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Data cache
  rightsGuides: RightsGuide[];
  trustedContacts: TrustedContact[];
  incidents: Incident[];
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setCurrentLocation: (location: LocationData | null) => void;
  setSelectedState: (state: string) => void;
  startRecording: () => void;
  stopRecording: () => void;
  setCurrentIncident: (incident: Incident | null) => void;
  setSubscription: (subscription: SubscriptionStatus) => void;
  setNotifications: (notifications: NotificationConfig) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setRightsGuides: (guides: RightsGuide[]) => void;
  setTrustedContacts: (contacts: TrustedContact[]) => void;
  setIncidents: (incidents: Incident[]) => void;
  addIncident: (incident: Incident) => void;
  updateIncident: (incidentId: string, updates: Partial<Incident>) => void;
  addTrustedContact: (contact: TrustedContact) => void;
  updateTrustedContact: (contactId: string, updates: Partial<TrustedContact>) => void;
  removeTrustedContact: (contactId: string) => void;
  clearError: () => void;
  reset: () => void;
}

const initialState = {
  user: null,
  isAuthenticated: false,
  currentLocation: null,
  selectedState: 'CA', // Default to California
  isRecording: false,
  currentIncident: null,
  recordingStartTime: null,
  subscription: {
    isActive: false,
    plan: 'free' as const,
    features: ['basic_guides', 'basic_recording']
  },
  notifications: {
    enabled: true,
    beforeInteraction: true,
    afterSharing: true,
    reminderInterval: 24
  },
  isLoading: false,
  error: null,
  rightsGuides: [],
  trustedContacts: [],
  incidents: []
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,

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
          recordingStartTime: now,
          currentIncident: {
            incidentId: `incident_${now}`,
            userId: get().user?.userId || '',
            timestamp: new Date().toISOString(),
            location: get().currentLocation || { latitude: 0, longitude: 0 },
            status: 'recording',
            sharedWith: []
          }
        });
      },

      stopRecording: () => {
        const state = get();
        if (state.currentIncident && state.recordingStartTime) {
          const duration = Math.floor((Date.now() - state.recordingStartTime) / 1000);
          const updatedIncident = {
            ...state.currentIncident,
            status: 'completed' as const,
            duration
          };
          
          set({ 
            isRecording: false, 
            recordingStartTime: null,
            currentIncident: updatedIncident
          });
          
          // Add to incidents list
          get().addIncident(updatedIncident);
        } else {
          set({ isRecording: false, recordingStartTime: null });
        }
      },

      setCurrentIncident: (currentIncident) => set({ currentIncident }),

      // Subscription actions
      setSubscription: (subscription) => set({ subscription }),

      // Notification actions
      setNotifications: (notifications) => set({ notifications }),

      // UI actions
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),

      // Data actions
      setRightsGuides: (rightsGuides) => set({ rightsGuides }),
      setTrustedContacts: (trustedContacts) => set({ trustedContacts }),
      setIncidents: (incidents) => set({ incidents }),

      addIncident: (incident) => {
        const state = get();
        const existingIndex = state.incidents.findIndex(i => i.incidentId === incident.incidentId);
        
        if (existingIndex >= 0) {
          // Update existing incident
          const updatedIncidents = [...state.incidents];
          updatedIncidents[existingIndex] = incident;
          set({ incidents: updatedIncidents });
        } else {
          // Add new incident
          set({ incidents: [incident, ...state.incidents] });
        }
      },

      updateIncident: (incidentId, updates) => {
        const state = get();
        const updatedIncidents = state.incidents.map(incident =>
          incident.incidentId === incidentId
            ? { ...incident, ...updates }
            : incident
        );
        set({ incidents: updatedIncidents });
        
        // Update current incident if it matches
        if (state.currentIncident?.incidentId === incidentId) {
          set({ currentIncident: { ...state.currentIncident, ...updates } });
        }
      },

      addTrustedContact: (contact) => {
        const state = get();
        set({ trustedContacts: [...state.trustedContacts, contact] });
      },

      updateTrustedContact: (contactId, updates) => {
        const state = get();
        const updatedContacts = state.trustedContacts.map(contact =>
          contact.id === contactId
            ? { ...contact, ...updates }
            : contact
        );
        set({ trustedContacts: updatedContacts });
      },

      removeTrustedContact: (contactId) => {
        const state = get();
        const updatedContacts = state.trustedContacts.filter(
          contact => contact.id !== contactId
        );
        set({ trustedContacts: updatedContacts });
      },

      // Reset all state
      reset: () => set(initialState)
    }),
    {
      name: 'rightsguard-storage',
      partialize: (state) => ({
        // Only persist certain parts of the state
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        selectedState: state.selectedState,
        subscription: state.subscription,
        notifications: state.notifications,
        trustedContacts: state.trustedContacts,
        incidents: state.incidents
      })
    }
  )
);

// Selectors for commonly used derived state
export const useUser = () => useAppStore(state => state.user);
export const useIsAuthenticated = () => useAppStore(state => state.isAuthenticated);
export const useCurrentLocation = () => useAppStore(state => state.currentLocation);
export const useSelectedState = () => useAppStore(state => state.selectedState);
export const useIsRecording = () => useAppStore(state => state.isRecording);
export const useCurrentIncident = () => useAppStore(state => state.currentIncident);
export const useSubscription = () => useAppStore(state => state.subscription);
export const useNotifications = () => useAppStore(state => state.notifications);
export const useIsLoading = () => useAppStore(state => state.isLoading);
export const useError = () => useAppStore(state => state.error);
export const useRightsGuides = () => useAppStore(state => state.rightsGuides);
export const useTrustedContacts = () => useAppStore(state => state.trustedContacts);
export const useIncidents = () => useAppStore(state => state.incidents);

// Action selectors
export const useAppActions = () => useAppStore(state => ({
  setUser: state.setUser,
  setAuthenticated: state.setAuthenticated,
  setCurrentLocation: state.setCurrentLocation,
  setSelectedState: state.setSelectedState,
  startRecording: state.startRecording,
  stopRecording: state.stopRecording,
  setCurrentIncident: state.setCurrentIncident,
  setSubscription: state.setSubscription,
  setNotifications: state.setNotifications,
  setLoading: state.setLoading,
  setError: state.setError,
  clearError: state.clearError,
  setRightsGuides: state.setRightsGuides,
  setTrustedContacts: state.setTrustedContacts,
  setIncidents: state.setIncidents,
  addIncident: state.addIncident,
  updateIncident: state.updateIncident,
  addTrustedContact: state.addTrustedContact,
  updateTrustedContact: state.updateTrustedContact,
  removeTrustedContact: state.removeTrustedContact,
  reset: state.reset
}));
