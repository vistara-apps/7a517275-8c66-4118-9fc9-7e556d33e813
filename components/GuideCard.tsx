'use client';

import { BookOpen, Globe, AlertTriangle } from 'lucide-react';
import { RightsGuide } from '@/lib/types';

interface GuideCardProps {
  guide: Partial<RightsGuide>;
  state: string;
  language: 'en' | 'es';
  variant?: 'default';
  onClick?: () => void;
}

export function GuideCard({ 
  guide, 
  state, 
  language, 
  variant = 'default',
  onClick 
}: GuideCardProps) {
  const content = guide.content || {
    yourRights: [],
    whatToSay: [],
    whatNotToSay: [],
    importantNotes: []
  };

  return (
    <div 
      className="glass-card p-6 cursor-pointer hover:bg-opacity-15 transition-all duration-200"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{state} Rights Guide</h3>
            <div className="flex items-center space-x-2 mt-1">
              <Globe className="h-3 w-3 text-white text-opacity-60" />
              <span className="text-xs text-white text-opacity-60">
                {language === 'en' ? 'English' : 'Español'}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-green-500 bg-opacity-20 px-2 py-1 rounded-full">
          <span className="text-xs text-green-300 font-medium">Updated</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white text-opacity-70">Your Rights</span>
          <span className="text-white font-medium">{content.yourRights.length} items</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-white text-opacity-70">What to Say</span>
          <span className="text-white font-medium">{content.whatToSay.length} scripts</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-white text-opacity-70">Important Notes</span>
          <span className="text-white font-medium">{content.importantNotes.length} tips</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white border-opacity-20">
        <div className="flex items-center space-x-2 text-amber-300">
          <AlertTriangle className="h-4 w-4" />
          <span className="text-xs">Tap to view full guide</span>
        </div>
      </div>
    </div>
  );
}
