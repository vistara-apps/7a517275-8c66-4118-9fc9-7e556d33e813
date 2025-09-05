// Core data model types based on specifications

export interface User {
  userId: string;
  createdAt: string;
  state: string;
  preferredLanguage: 'en' | 'es';
  trustedContacts: TrustedContact[];
}

export interface TrustedContact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  relationship: string;
}

export interface Incident {
  incidentId: string;
  userId: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  recordingUrl?: string;
  summaryUrl?: string;
  sharedWith: string[];
  status: 'recording' | 'completed' | 'shared';
  duration?: number;
  notes?: string;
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
  lastUpdated: string;
}

export interface Script {
  id: string;
  scenario: string;
  content: string;
  language: 'en' | 'es';
  category: 'traffic_stop' | 'search' | 'arrest' | 'general';
}

// UI Component Props Types
export interface GuideCardProps {
  guide: RightsGuide;
  onSelect: (guide: RightsGuide) => void;
  variant?: 'default';
}

export interface ScriptButtonProps {
  script: Script;
  onSelect: (script: Script) => void;
  variant?: 'primary' | 'secondary';
}

export interface RecordButtonProps {
  isRecording: boolean;
  onToggleRecording: () => void;
  variant?: 'default' | 'danger';
}

export interface ShareButtonProps {
  incident: Incident;
  onShare: (contacts: string[]) => void;
  variant?: 'default' | 'icon';
}

export interface ContactSelectorProps {
  contacts: TrustedContact[];
  selectedContacts: string[];
  onSelectionChange: (contactIds: string[]) => void;
  variant?: 'default';
}

export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  variant?: 'default';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SubscriptionStatus {
  isActive: boolean;
  plan: 'free' | 'premium';
  expiresAt?: string;
  features: string[];
}

// Location and State Types
export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface StateInfo {
  code: string;
  name: string;
  hasGuide: boolean;
}

// Recording Types
export interface RecordingConfig {
  audio: boolean;
  video: boolean;
  quality: 'low' | 'medium' | 'high';
  maxDuration: number; // in minutes
}

export interface MediaStream {
  id: string;
  type: 'audio' | 'video';
  stream: MediaStream;
  isActive: boolean;
}

// Notification Types
export interface NotificationConfig {
  enabled: boolean;
  beforeInteraction: boolean;
  afterSharing: boolean;
  reminderInterval?: number; // in hours
}

// Store State Types
export interface AppState {
  user: User | null;
  currentLocation: LocationData | null;
  selectedState: string;
  isRecording: boolean;
  currentIncident: Incident | null;
  subscription: SubscriptionStatus;
  notifications: NotificationConfig;
}

// Frame/Farcaster Types
export interface FrameMetadata {
  title: string;
  description: string;
  image: string;
  buttons: FrameButton[];
}

export interface FrameButton {
  label: string;
  action: 'post' | 'link' | 'mint';
  target?: string;
}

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

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

// Utility Types
export type Language = 'en' | 'es';
export type Theme = 'light' | 'dark';
export type RecordingStatus = 'idle' | 'recording' | 'paused' | 'stopped';
export type IncidentStatus = 'draft' | 'recording' | 'completed' | 'shared';

// Component Variant Types
export type ButtonVariant = 'default' | 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
export type CardVariant = 'default' | 'elevated' | 'outlined';
export type AlertVariant = 'default' | 'destructive' | 'warning' | 'success';

export default {};
