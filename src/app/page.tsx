'use client';

import React, { useEffect, useState } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { Header } from '@/components/layout/Header';
import { GuideCard } from '@/components/features/GuideCard';
import { RecordButton } from '@/components/features/RecordButton';
import { ScriptButton } from '@/components/features/ScriptButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, MessageSquare, Video, Shield, Users, Settings, Globe } from 'lucide-react';
import { useAppStore, useAppActions } from '@/store/useAppStore';
import { getCurrentLocation, getStateFromCoordinates, US_STATES } from '@/lib/utils';
import type { RightsGuide, Script } from '@/types';

// Mock data for demonstration - in production, this would come from APIs
const mockRightsGuides: RightsGuide[] = [
  {
    guideId: 'ca-en-001',
    state: 'CA',
    language: 'en',
    content: {
      whatToSay: [
        'I am exercising my right to remain silent.',
        'I do not consent to any searches.',
        'Am I free to leave?',
        'I would like to speak to a lawyer.'
      ],
      whatNotToSay: [
        "Don't admit to any wrongdoing",
        "Don't volunteer information",
        "Don't consent to searches",
        "Don't resist physically"
      ],
      yourRights: [
        'Right to remain silent (5th Amendment)',
        'Right to refuse searches (4th Amendment)',
        'Right to an attorney (6th Amendment)',
        'Right to know if you are being detained'
      ],
      importantNotes: [
        'Stay calm and respectful',
        'Keep your hands visible',
        'Do not run or resist',
        'Ask for a lawyer immediately if arrested'
      ]
    },
    lastUpdated: new Date().toISOString()
  }
];

const mockScripts: Script[] = [
  {
    id: 'traffic-stop-en-001',
    scenario: 'Traffic Stop Response',
    content: 'Officer, I am exercising my right to remain silent. I do not consent to any searches of my person or vehicle. Am I free to leave?',
    language: 'en',
    category: 'traffic_stop'
  },
  {
    id: 'general-en-001',
    scenario: 'General Interaction',
    content: 'I am exercising my constitutional right to remain silent. I do not consent to any searches. I would like to speak to a lawyer.',
    language: 'en',
    category: 'general'
  }
];

export default function HomePage() {
  const { ready, authenticated, login, user } = usePrivy();
  const { 
    selectedState, 
    isRecording, 
    currentLocation,
    subscription 
  } = useAppStore();
  
  const {
    setCurrentLocation,
    setSelectedState,
    startRecording,
    stopRecording,
    setUser,
    setAuthenticated
  } = useAppActions();

  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>('en');

  // Handle authentication state
  useEffect(() => {
    if (ready) {
      setAuthenticated(authenticated);
      if (authenticated && user) {
        setUser({
          userId: user.id,
          createdAt: user.createdAt?.toISOString() || new Date().toISOString(),
          state: selectedState,
          preferredLanguage: selectedLanguage,
          trustedContacts: []
        });
      }
    }
  }, [ready, authenticated, user, selectedState, selectedLanguage, setAuthenticated, setUser]);

  // Get user location on mount
  useEffect(() => {
    const getLocation = async () => {
      setIsLocationLoading(true);
      try {
        const position = await getCurrentLocation();
        const locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: Date.now()
        };
        setCurrentLocation(locationData);
        
        // Get state from coordinates
        const state = await getStateFromCoordinates(
          position.coords.latitude, 
          position.coords.longitude
        );
        setSelectedState(state);
      } catch (error) {
        console.error('Error getting location:', error);
        // Default to California if location fails
        setSelectedState('CA');
      } finally {
        setIsLocationLoading(false);
      }
    };

    getLocation();
  }, [setCurrentLocation, setSelectedState]);

  const handleGuideSelect = (guide: RightsGuide) => {
    // Navigate to guide detail page
    console.log('Selected guide:', guide);
  };

  const handleScriptSelect = (script: Script) => {
    // Handle script selection
    console.log('Selected script:', script);
  };

  const handleRecordingToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const currentStateGuides = mockRightsGuides.filter(
    guide => guide.state === selectedState && guide.language === selectedLanguage
  );

  const currentScripts = mockScripts.filter(
    script => script.language === selectedLanguage
  );

  if (!ready) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="container-app py-8">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <Shield className="h-16 w-16 text-accent mx-auto" />
            <h1 className="text-display text-text-primary">RightsGuard</h1>
            <p className="text-body text-text-secondary max-w-md mx-auto">
              Know your rights, every time. Instant access to rights information and documentation tools during police interactions.
            </p>
          </div>

          <div className="space-y-4">
            <Button 
              onClick={login}
              size="lg"
              className="w-full max-w-sm"
            >
              Get Started
            </Button>
            
            <p className="text-caption text-text-secondary">
              Secure authentication with wallet or email
            </p>
          </div>

          {/* Feature preview */}
          <div className="grid gap-4 mt-8">
            <Card>
              <CardHeader className="text-center">
                <MapPin className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-lg">State-Specific Guides</CardTitle>
                <CardDescription>
                  Get rights information tailored to your location
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Video className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-lg">One-Tap Recording</CardTitle>
                <CardDescription>
                  Discreetly document interactions for your safety
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <MessageSquare className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-lg">Smart Scripts</CardTitle>
                <CardDescription>
                  Know exactly what to say in any situation
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container-app py-6 space-y-6">
        {/* Location and State Selection */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-accent" />
                <CardTitle className="text-lg">Your Location</CardTitle>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedLanguage(selectedLanguage === 'en' ? 'es' : 'en')}
                  className="text-xs"
                >
                  <Globe className="h-3 w-3 mr-1" />
                  {selectedLanguage === 'en' ? '🇺🇸 EN' : '🇪🇸 ES'}
                </Button>
              </div>
            </div>
            <CardDescription>
              {isLocationLoading 
                ? 'Getting your location...' 
                : `Currently showing rights for ${US_STATES.find(s => s.code === selectedState)?.name || selectedState}`
              }
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-4">
          {/* Recording Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Video className="h-5 w-5 text-accent" />
                <span>Emergency Recording</span>
              </CardTitle>
              <CardDescription>
                Start recording immediately if you feel unsafe
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecordButton
                isRecording={isRecording}
                onToggleRecording={handleRecordingToggle}
                variant={isRecording ? 'danger' : 'default'}
              />
            </CardContent>
          </Card>

          {/* Rights Guides */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-heading text-text-primary">Your Rights Guide</h2>
              {subscription.plan === 'free' && (
                <Button variant="outline" size="sm">
                  Upgrade for More
                </Button>
              )}
            </div>
            
            {currentStateGuides.length > 0 ? (
              <div className="space-y-4">
                {currentStateGuides.map((guide) => (
                  <GuideCard
                    key={guide.guideId}
                    guide={guide}
                    onSelect={handleGuideSelect}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-text-secondary">
                    Rights guide for {US_STATES.find(s => s.code === selectedState)?.name} is being prepared.
                  </p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Request Guide
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Quick Scripts */}
          <div className="space-y-4">
            <h2 className="text-heading text-text-primary">Quick Scripts</h2>
            <div className="space-y-3">
              {currentScripts.map((script) => (
                <ScriptButton
                  key={script.id}
                  script={script}
                  onSelect={handleScriptSelect}
                  variant="primary"
                />
              ))}
            </div>
          </div>

          {/* Additional Features */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="cursor-pointer hover:shadow-card transition-shadow">
              <CardHeader className="text-center">
                <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-base">Trusted Contacts</CardTitle>
                <CardDescription className="text-xs">
                  Manage emergency contacts
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="cursor-pointer hover:shadow-card transition-shadow">
              <CardHeader className="text-center">
                <Settings className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-base">Settings</CardTitle>
                <CardDescription className="text-xs">
                  Customize your experience
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
