// Core data types based on the technical specifications

export interface User {
  userId: string;
  createdAt: string;
  state: string;
  preferredLanguage: 'en' | 'es';
  trustedContacts: string[];
}

export interface Incident {
  incidentId: string;
  userId: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    accuracy?: number;
  };
  recordingUrl?: string;
  summaryUrl?: string;
  sharedWith: string[];
  status: 'recording' | 'completed' | 'shared';
}

export interface RightsGuide {
  guideId: string;
  state: string;
  language: 'en' | 'es';
  content: {
    whatToSay: string[];
    whatNotToSay: string[];
    yourRights: string[];
    importantNotes: string[];
  };
  lastUpdated: string;
}

export interface Script {
  id: string;
  scenario: string;
  content: string;
  language: 'en' | 'es';
  category: 'traffic_stop' | 'search' | 'arrest' | 'general';
}

// Component prop types
export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  variant?: 'default';
}

export interface GuideCardProps {
  guide: RightsGuide;
  onSelect: (guide: RightsGuide) => void;
  variant?: 'default';
}

export interface RecordButtonProps {
  isRecording: boolean;
  onToggleRecording: () => void;
  variant?: 'default' | 'danger';
}

export interface ScriptButtonProps {
  script: Script;
  onSelect: (script: Script) => void;
  variant?: 'primary' | 'secondary';
}

// App state types
export interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // Location state
  currentLocation: {
    latitude: number;
    longitude: number;
    accuracy: number;
    timestamp: number;
  } | null;
  selectedState: string;
  
  // Recording state
  isRecording: boolean;
  currentRecording: {
    startTime: number;
    duration: number;
    hasAudio: boolean;
    hasVideo: boolean;
  } | null;
  
  // App settings
  preferredLanguage: 'en' | 'es';
  subscription: {
    plan: 'free' | 'premium';
    expiresAt: string | null;
  };
  
  // UI state
  isLoading: boolean;
  error: string | null;
}

export interface AppActions {
  // User actions
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  
  // Location actions
  setCurrentLocation: (location: AppState['currentLocation']) => void;
  setSelectedState: (state: string) => void;
  
  // Recording actions
  startRecording: () => void;
  stopRecording: () => void;
  
  // Settings actions
  setPreferredLanguage: (language: 'en' | 'es') => void;
  setSubscription: (subscription: AppState['subscription']) => void;
  
  // UI actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

// API types
export interface FrameRequest {
  untrustedData: {
    fid: number;
    url: string;
    messageHash: string;
    timestamp: number;
    network: number;
    buttonIndex: number;
    castId: {
      fid: number;
      hash: string;
    };
  };
  trustedData: {
    messageBytes: string;
  };
}

export interface OpenAIScriptRequest {
  scenario: string;
  state: string;
  language: 'en' | 'es';
  category: Script['category'];
}

export interface SupabaseUser {
  id: string;
  email?: string;
  created_at: string;
  state?: string;
  preferred_language?: 'en' | 'es';
  trusted_contacts?: string[];
}

// Utility types
export type StateCode = 
  | 'AL' | 'AK' | 'AZ' | 'AR' | 'CA' | 'CO' | 'CT' | 'DE' | 'FL' | 'GA'
  | 'HI' | 'ID' | 'IL' | 'IN' | 'IA' | 'KS' | 'KY' | 'LA' | 'ME' | 'MD'
  | 'MA' | 'MI' | 'MN' | 'MS' | 'MO' | 'MT' | 'NE' | 'NV' | 'NH' | 'NJ'
  | 'NM' | 'NY' | 'NC' | 'ND' | 'OH' | 'OK' | 'OR' | 'PA' | 'RI' | 'SC'
  | 'SD' | 'TN' | 'TX' | 'UT' | 'VT' | 'VA' | 'WA' | 'WV' | 'WI' | 'WY'
  | 'DC';

export interface USState {
  code: StateCode;
  name: string;
}

