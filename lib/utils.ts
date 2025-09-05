import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function getCurrentLocation(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000
    });
  });
}

export function generateIncidentId(): string {
  return `incident_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateSummary(incident: any): string {
  const timestamp = new Date(incident.timestamp).toLocaleString();
  const location = incident.location.address || `${incident.location.latitude}, ${incident.location.longitude}`;
  
  return `INCIDENT SUMMARY
Time: ${timestamp}
Location: ${location}
Status: ${incident.status}
Recording: ${incident.recordingUrl ? 'Available' : 'Not available'}

This is an automated summary from RightsGuard app.
For assistance, contact your legal representative.`;
}

export async function shareIncident(summary: string, contacts: string[]) {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'RightsGuard Incident Report',
        text: summary,
      });
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback to copying to clipboard
      await navigator.clipboard.writeText(summary);
    }
  } else {
    // Fallback for browsers without Web Share API
    await navigator.clipboard.writeText(summary);
  }
}
