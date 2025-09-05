'use client';

import React from 'react';
import { ArrowLeft, Shield, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { HeaderProps } from '@/types';

export function Header({ 
  title = 'RightsGuard', 
  showBack = false, 
  onBack, 
  variant = 'default',
  className,
  ...props 
}: HeaderProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <header 
      className={cn(
        "flex items-center justify-between p-4 bg-surface border-b border-border",
        className
      )}
      {...props}
    >
      <div className="flex items-center space-x-3">
        {showBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-8 w-8"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        
        <div className="flex items-center space-x-2">
          <Shield className="h-6 w-6 text-accent" />
          <h1 className="text-xl font-semibold text-text-primary">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
