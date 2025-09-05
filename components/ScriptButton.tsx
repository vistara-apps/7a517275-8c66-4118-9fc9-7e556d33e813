'use client';

import { MessageSquare, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ScriptButtonProps {
  script: string;
  scenario: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export function ScriptButton({ 
  script, 
  scenario, 
  variant = 'primary',
  onClick 
}: ScriptButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const baseClasses = "glass-card p-4 text-left transition-all duration-200 hover:bg-opacity-15";
  const variantClasses = {
    primary: "border-l-4 border-purple-400",
    secondary: "border-l-4 border-blue-400"
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <MessageSquare className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-medium text-white">{scenario}</span>
        </div>
        <button
          onClick={handleCopy}
          className="p-1 rounded hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-400" />
          ) : (
            <Copy className="h-4 w-4 text-white text-opacity-60" />
          )}
        </button>
      </div>
      
      <p className="text-white text-opacity-90 text-sm leading-relaxed">
        "{script}"
      </p>
      
      <div className="mt-3 pt-3 border-t border-white border-opacity-20">
        <span className="text-xs text-white text-opacity-60">
          {copied ? 'Copied to clipboard!' : 'Tap to use • Long press to copy'}
        </span>
      </div>
    </div>
  );
}
