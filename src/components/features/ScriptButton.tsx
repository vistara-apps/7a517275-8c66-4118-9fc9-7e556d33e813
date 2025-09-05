'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Check, MessageSquare, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { copyToClipboard } from '@/lib/utils';
import type { ScriptButtonProps } from '@/types';

export function ScriptButton({ 
  script, 
  onSelect, 
  variant = 'primary',
  className,
  ...props 
}: ScriptButtonProps & React.HTMLAttributes<HTMLDivElement>) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(script.content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(script.content);
      utterance.lang = script.language === 'es' ? 'es-US' : 'en-US';
      utterance.rate = 0.8; // Slightly slower for clarity
      speechSynthesis.speak(utterance);
    }
  };

  const getCategoryIcon = () => {
    switch (script.category) {
      case 'traffic_stop':
        return '🚗';
      case 'search':
        return '🔍';
      case 'arrest':
        return '⚖️';
      default:
        return '💬';
    }
  };

  const getCategoryLabel = () => {
    const labels = {
      en: {
        traffic_stop: 'Traffic Stop',
        search: 'Search',
        arrest: 'Arrest',
        general: 'General'
      },
      es: {
        traffic_stop: 'Parada de Tráfico',
        search: 'Registro',
        arrest: 'Arresto',
        general: 'General'
      }
    };
    
    return labels[script.language][script.category];
  };

  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card",
        "border border-border bg-surface",
        variant === 'primary' && "border-accent/20 bg-accent/5",
        className
      )}
      onClick={() => {
        setIsExpanded(!isExpanded);
        onSelect(script);
      }}
      {...props}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{getCategoryIcon()}</span>
            <div>
              <CardTitle className="text-base font-semibold text-text-primary">
                {script.scenario}
              </CardTitle>
              <CardDescription className="text-xs text-text-secondary">
                {getCategoryLabel()}
              </CardDescription>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSpeak}
              className="h-6 w-6 text-text-secondary hover:text-accent"
              title={script.language === 'es' ? 'Escuchar' : 'Listen'}
            >
              <Volume2 className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className="h-6 w-6 text-text-secondary hover:text-accent"
              title={script.language === 'es' ? 'Copiar' : 'Copy'}
            >
              {copied ? (
                <Check className="h-3 w-3 text-green-600" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Script preview */}
          <div className={cn(
            "text-sm text-text-primary p-3 rounded-md bg-bg/50 border border-border/50",
            "transition-all duration-200",
            isExpanded ? "max-h-none" : "max-h-16 overflow-hidden"
          )}>
            <p className={cn(
              "leading-relaxed",
              !isExpanded && "line-clamp-2"
            )}>
              "{script.content}"
            </p>
          </div>

          {/* Expand/collapse button */}
          {script.content.length > 100 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="text-xs text-accent hover:text-accent/80"
            >
              {isExpanded 
                ? (script.language === 'es' ? 'Ver menos' : 'Show less')
                : (script.language === 'es' ? 'Ver más' : 'Show more')
              }
            </Button>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-2">
            <span className={cn(
              "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
              script.language === 'es' 
                ? "bg-blue-100 text-blue-800" 
                : "bg-green-100 text-green-800"
            )}>
              {script.language === 'es' ? '🇪🇸 ES' : '🇺🇸 EN'}
            </span>

            <div className="flex items-center space-x-2">
              <Button
                variant={variant === 'primary' ? 'default' : 'secondary'}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(script);
                }}
                className="text-xs"
              >
                <MessageSquare className="h-3 w-3 mr-1" />
                {script.language === 'es' ? 'Usar' : 'Use'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
