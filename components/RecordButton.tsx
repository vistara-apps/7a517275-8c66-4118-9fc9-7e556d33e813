'use client';

import { Mic, Square, Play, Pause } from 'lucide-react';
import { useState, useEffect } from 'react';
import { RecordingState } from '@/lib/types';
import { formatTime } from '@/lib/utils';

interface RecordButtonProps {
  variant?: 'danger' | 'default';
  onStartRecording?: () => void;
  onStopRecording?: () => void;
  onPauseRecording?: () => void;
}

export function RecordButton({ 
  variant = 'danger',
  onStartRecording,
  onStopRecording,
  onPauseRecording
}: RecordButtonProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (recordingState === 'recording') {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [recordingState]);

  const handleRecordingAction = () => {
    switch (recordingState) {
      case 'idle':
        setRecordingState('recording');
        setRecordingTime(0);
        onStartRecording?.();
        break;
      case 'recording':
        setRecordingState('paused');
        onPauseRecording?.();
        break;
      case 'paused':
        setRecordingState('recording');
        break;
    }
  };

  const handleStopRecording = () => {
    setRecordingState('completed');
    onStopRecording?.();
    setTimeout(() => {
      setRecordingState('idle');
      setRecordingTime(0);
    }, 2000);
  };

  const getButtonContent = () => {
    switch (recordingState) {
      case 'idle':
        return {
          icon: <Mic className="h-6 w-6" />,
          text: 'Start Recording',
          className: 'btn-danger'
        };
      case 'recording':
        return {
          icon: <Pause className="h-6 w-6" />,
          text: `Recording ${formatTime(recordingTime)}`,
          className: 'bg-red-500 text-white px-6 py-3 rounded-lg font-medium animate-pulse'
        };
      case 'paused':
        return {
          icon: <Play className="h-6 w-6" />,
          text: `Paused ${formatTime(recordingTime)}`,
          className: 'bg-yellow-500 text-white px-6 py-3 rounded-lg font-medium'
        };
      case 'completed':
        return {
          icon: <Square className="h-6 w-6" />,
          text: 'Recording Saved',
          className: 'bg-green-500 text-white px-6 py-3 rounded-lg font-medium'
        };
    }
  };

  const buttonContent = getButtonContent();

  return (
    <div className="glass-card p-6 text-center">
      <div className="space-y-4">
        <button
          onClick={handleRecordingAction}
          className={`${buttonContent.className} w-full flex items-center justify-center space-x-2 transition-all duration-200`}
          disabled={recordingState === 'completed'}
        >
          {buttonContent.icon}
          <span>{buttonContent.text}</span>
        </button>
        
        {recordingState !== 'idle' && recordingState !== 'completed' && (
          <button
            onClick={handleStopRecording}
            className="btn-secondary w-full flex items-center justify-center space-x-2"
          >
            <Square className="h-4 w-4" />
            <span>Stop & Save</span>
          </button>
        )}
        
        <p className="text-xs text-white text-opacity-60">
          {recordingState === 'idle' && 'Tap to start recording your interaction'}
          {recordingState === 'recording' && 'Recording in progress - stay safe'}
          {recordingState === 'paused' && 'Recording paused - tap to continue'}
          {recordingState === 'completed' && 'Recording saved successfully'}
        </p>
      </div>
    </div>
  );
}
