'use client';

import { Share2, Send, Users } from 'lucide-react';
import { useState } from 'react';

interface ShareButtonProps {
  variant?: 'default' | 'icon';
  incidentSummary?: string;
  onShare?: (contacts: string[]) => void;
}

export function ShareButton({ 
  variant = 'default',
  incidentSummary = '',
  onShare
}: ShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  const handleShare = async () => {
    setIsSharing(true);
    
    try {
      if (navigator.share && incidentSummary) {
        await navigator.share({
          title: 'RightsGuard Incident Report',
          text: incidentSummary,
        });
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(incidentSummary);
        alert('Incident summary copied to clipboard');
      }
      
      onShare?.(selectedContacts);
    } catch (error) {
      console.error('Error sharing:', error);
    } finally {
      setIsSharing(false);
    }
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleShare}
        disabled={isSharing}
        className="p-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-200"
      >
        <Share2 className="h-5 w-5 text-white" />
      </button>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
          <Share2 className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Share Incident</h3>
          <p className="text-sm text-white text-opacity-70">Send to trusted contacts</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-white text-opacity-60" />
            <span className="text-sm text-white">Emergency Contacts</span>
          </div>
          <span className="text-xs text-white text-opacity-60">2 selected</span>
        </div>
      </div>

      <button
        onClick={handleShare}
        disabled={isSharing}
        className="btn-primary w-full flex items-center justify-center space-x-2"
      >
        <Send className="h-4 w-4" />
        <span>{isSharing ? 'Sharing...' : 'Share Now'}</span>
      </button>

      <p className="text-xs text-white text-opacity-60 mt-3 text-center">
        Incident details will be shared with your trusted contacts
      </p>
    </div>
  );
}
