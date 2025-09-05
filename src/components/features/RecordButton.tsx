'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Video, VideoOff, Square, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDuration } from '@/lib/utils';
import type { RecordButtonProps } from '@/types';

export function RecordButton({ 
  isRecording, 
  onToggleRecording, 
  variant = 'default',
  className,
  ...props 
}: RecordButtonProps & React.HTMLAttributes<HTMLDivElement>) {
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasAudio, setHasAudio] = useState(true);
  const [hasVideo, setHasVideo] = useState(false);

  // Update recording time every second when recording
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const handleToggleRecording = () => {
    onToggleRecording();
  };

  const buttonVariant = variant === 'danger' ? 'danger' : 'default';

  return (
    <div 
      className={cn(
        "flex flex-col items-center space-y-4 p-6 bg-surface rounded-lg border border-border",
        className
      )}
      {...props}
    >
      {/* Recording status and timer */}
      {isRecording && (
        <div className="flex items-center space-x-2 text-sm">
          <div className="flex items-center space-x-1">
            <Circle className="h-2 w-2 fill-red-500 text-red-500 animate-pulse" />
            <span className="text-red-600 font-medium">RECORDING</span>
          </div>
          <span className="text-text-secondary">
            {formatDuration(recordingTime)}
          </span>
        </div>
      )}

      {/* Main record button */}
      <div className="relative">
        <Button
          variant={isRecording ? 'danger' : buttonVariant}
          size="lg"
          onClick={handleToggleRecording}
          className={cn(
            "h-20 w-20 rounded-full transition-all duration-200",
            isRecording 
              ? "bg-red-600 hover:bg-red-700 animate-pulse" 
              : "bg-accent hover:bg-accent/90",
            "shadow-lg hover:shadow-xl"
          )}
        >
          {isRecording ? (
            <Square className="h-8 w-8" />
          ) : (
            <Circle className="h-8 w-8" />
          )}
        </Button>

        {/* Recording indicator ring */}
        {isRecording && (
          <div className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping" />
        )}
      </div>

      {/* Recording options */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setHasAudio(!hasAudio)}
          className={cn(
            "flex items-center space-x-1",
            hasAudio ? "text-accent" : "text-text-secondary"
          )}
          disabled={isRecording}
        >
          {hasAudio ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          <span className="text-xs">Audio</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setHasVideo(!hasVideo)}
          className={cn(
            "flex items-center space-x-1",
            hasVideo ? "text-accent" : "text-text-secondary"
          )}
          disabled={isRecording}
        >
          {hasVideo ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
          <span className="text-xs">Video</span>
        </Button>
      </div>

      {/* Instructions */}
      <div className="text-center text-sm text-text-secondary max-w-xs">
        {isRecording ? (
          <p>Recording in progress. Tap the square to stop.</p>
        ) : (
          <p>Tap the circle to start recording your interaction discreetly.</p>
        )}
      </div>

      {/* Emergency note */}
      {!isRecording && (
        <div className="text-center text-xs text-text-secondary bg-yellow-50 p-2 rounded border border-yellow-200">
          <p className="font-medium text-yellow-800">⚠️ Safety First</p>
          <p className="text-yellow-700">
            Only use when safe to do so. Your safety is the priority.
          </p>
        </div>
      )}
    </div>
  );
}
