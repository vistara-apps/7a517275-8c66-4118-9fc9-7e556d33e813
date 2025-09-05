export interface User {
  userId: string;
  createdAt: Date;
  state: string;
  preferredLanguage: 'en' | 'es';
  trustedContacts: string[];
}

export interface Incident {
  incidentId: string;
  userId: string;
  timestamp: Date;
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  recordingUrl?: string;
  summaryUrl?: string;
  sharedWith: string[];
  status: 'recording' | 'completed' | 'shared';
}

export interface RightsGuide {
  guideId: string;
  state: string;
  content: {
    whatToSay: string[];
    whatNotToSay: string[];
    yourRights: string[];
    importantNotes: string[];
  };
  language: 'en' | 'es';
  lastUpdated: Date;
}

export interface Script {
  id: string;
  scenario: string;
  content: string;
  language: 'en' | 'es';
  state?: string;
}

export type RecordingState = 'idle' | 'recording' | 'paused' | 'completed';

export interface AppState {
  user: User | null;
  currentIncident: Incident | null;
  recordingState: RecordingState;
  selectedState: string;
  selectedLanguage: 'en' | 'es';
}
