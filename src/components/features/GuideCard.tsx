'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getStateName, formatDate } from '@/lib/utils';
import type { GuideCardProps } from '@/types';

export function GuideCard({ 
  guide, 
  onSelect, 
  variant = 'default',
  className,
  ...props 
}: GuideCardProps & React.HTMLAttributes<HTMLDivElement>) {
  const stateName = getStateName(guide.state);
  
  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card hover:scale-[1.02]",
        "border border-border bg-surface",
        className
      )}
      onClick={() => onSelect(guide)}
      {...props}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-accent" />
            <CardTitle className="text-lg font-semibold text-text-primary">
              {stateName} Rights Guide
            </CardTitle>
          </div>
          <ChevronRight className="h-4 w-4 text-text-secondary" />
        </div>
        
        <CardDescription className="text-text-secondary">
          {guide.language === 'es' ? 'Guía de derechos específica del estado' : 'State-specific rights information'}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Quick preview of content */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-text-primary">
                {guide.language === 'es' ? 'Qué decir:' : 'What to say:'}
              </span>
              <span className="text-text-secondary ml-1">
                {guide.content.whatToSay.length} {guide.language === 'es' ? 'frases' : 'phrases'}
              </span>
            </div>
            <div>
              <span className="font-medium text-text-primary">
                {guide.language === 'es' ? 'Tus derechos:' : 'Your rights:'}
              </span>
              <span className="text-text-secondary ml-1">
                {guide.content.yourRights.length} {guide.language === 'es' ? 'derechos' : 'rights'}
              </span>
            </div>
          </div>

          {/* Last updated */}
          <div className="flex items-center space-x-1 text-xs text-text-secondary">
            <Clock className="h-3 w-3" />
            <span>
              {guide.language === 'es' ? 'Actualizado:' : 'Updated:'} {formatDate(guide.lastUpdated)}
            </span>
          </div>

          {/* Language indicator */}
          <div className="flex justify-between items-center">
            <span className={cn(
              "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
              guide.language === 'es' 
                ? "bg-blue-100 text-blue-800" 
                : "bg-green-100 text-green-800"
            )}>
              {guide.language === 'es' ? '🇪🇸 Español' : '🇺🇸 English'}
            </span>
            
            <Button 
              variant="ghost" 
              size="sm"
              className="text-accent hover:text-accent/80"
            >
              {guide.language === 'es' ? 'Ver guía' : 'View guide'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
