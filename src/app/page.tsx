'use client';

import React, { useEffect, useState } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, MessageSquare, Video, Shield, Users, Settings, Globe, Circle, Square } from 'lucide-react';
import { useAppStore, useAppActions } from '@/store/useAppStore';
import { getCurrentLocation, getStateFromCoordinates, US_STATES } from '@/lib/utils';

export default function HomePage() {
  const { ready, authenticated, login, user } = usePrivy();
  const { 
    selectedState, 
    isRecording, 
    currentLocation,
    subscription,
    preferredLanguage 
  } = useAppStore();
  
  const {
    setCurrentLocation,
    setSelectedState,
    startRecording,
    stopRecording,
    setUser,
    setAuthenticated,
    setPreferredLanguage
  } = useAppActions();

  const [isLocationLoading, setIsLocationLoading] = useState(false);

  // Handle authentication state
  useEffect(() => {
    if (ready) {
      setAuthenticated(authenticated);
      if (authenticated && user) {
        setUser({
          userId: user.id,
          createdAt: user.createdAt?.toISOString() || new Date().toISOString(),
          state: selectedState,
          preferredLanguage: preferredLanguage,
          trustedContacts: []
        });
      }
    }
  }, [ready, authenticated, user, selectedState, preferredLanguage, setAuthenticated, setUser]);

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

  const handleRecordingToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  if (!ready) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="container-app py-8">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <Shield className="h-16 w-16 text-green-500 mx-auto" />
            <h1 className="text-display">RightsGuard</h1>
            <p className="text-body text-gray-600 max-w-md mx-auto">
              Know your rights, every time. Instant access to rights information and documentation tools during police interactions.
            </p>
          </div>

          <div className="space-y-4">
            <Button 
              onClick={login}
              size="lg"
              className="w-full max-w-sm bg-green-500 hover:bg-green-600"
            >
              Get Started
            </Button>
            
            <p className="text-caption text-gray-500">
              Secure authentication with wallet or email
            </p>
          </div>

          {/* Feature preview */}
          <div className="grid gap-4 mt-8">
            <Card>
              <CardHeader className="text-center">
                <MapPin className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <CardTitle className="text-lg">State-Specific Guides</CardTitle>
                <CardDescription>
                  Get rights information tailored to your location
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Video className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <CardTitle className="text-lg">One-Tap Recording</CardTitle>
                <CardDescription>
                  Discreetly document interactions for your safety
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <MessageSquare className="h-8 w-8 text-green-500 mx-auto mb-2" />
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
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Shield className="h-6 w-6 text-green-500" />
          <h1 className="text-xl font-semibold">RightsGuard</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPreferredLanguage(preferredLanguage === 'en' ? 'es' : 'en')}
            className="text-xs"
          >
            <Globe className="h-3 w-3 mr-1" />
            {preferredLanguage === 'en' ? '🇺🇸 EN' : '🇪🇸 ES'}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>
      
      <main className="flex-1 container-app py-6 space-y-6">
        {/* Location Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-green-500" />
                <CardTitle className="text-lg">Your Location</CardTitle>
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

        {/* Emergency Recording */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Video className="h-5 w-5 text-green-500" />
              <span>Emergency Recording</span>
            </CardTitle>
            <CardDescription>
              Start recording immediately if you feel unsafe
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-4 p-6">
              {/* Recording status */}
              {isRecording && (
                <div className="flex items-center space-x-2 text-sm">
                  <Circle className="h-2 w-2 fill-red-500 text-red-500 animate-pulse" />
                  <span className="text-red-600 font-medium">RECORDING</span>
                </div>
              )}

              {/* Main record button */}
              <div className="relative">
                <Button
                  variant={isRecording ? 'destructive' : 'default'}
                  size="lg"
                  onClick={handleRecordingToggle}
                  className={`h-20 w-20 rounded-full transition-all duration-200 ${
                    isRecording 
                      ? "bg-red-600 hover:bg-red-700 animate-pulse" 
                      : "bg-green-500 hover:bg-green-600"
                  } shadow-lg hover:shadow-xl`}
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

              {/* Instructions */}
              <div className="text-center text-sm text-gray-600 max-w-xs">
                {isRecording ? (
                  <p>Recording in progress. Tap the square to stop.</p>
                ) : (
                  <p>Tap the circle to start recording your interaction discreetly.</p>
                )}
              </div>

              {/* Safety note */}
              {!isRecording && (
                <div className="text-center text-xs text-gray-600 bg-yellow-50 p-2 rounded border border-yellow-200">
                  <p className="font-medium text-yellow-800">⚠️ Safety First</p>
                  <p className="text-yellow-700">
                    Only use when safe to do so. Your safety is the priority.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Rights Guide */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-heading">Your Rights Guide</h2>
            {subscription.plan === 'free' && (
              <Button variant="outline" size="sm">
                Upgrade for More
              </Button>
            )}
          </div>
          
          <Card>
            <CardContent className="text-center py-8">
              <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                Rights guide for {US_STATES.find(s => s.code === selectedState)?.name} is being prepared.
              </p>
              <Button variant="outline" size="sm" className="mt-4">
                Request Guide
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Scripts */}
        <div className="space-y-4">
          <h2 className="text-heading">Quick Scripts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Traffic Stop Response</CardTitle>
              <CardDescription className="text-xs">Traffic Stop</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm p-3 rounded-md bg-gray-50 border border-gray-200 mb-3">
                <p className="leading-relaxed">
                  "Officer, I am exercising my right to remain silent. I do not consent to any searches of my person or vehicle. Am I free to leave?"
                </p>
              </div>
              <Button size="sm" className="bg-green-500 hover:bg-green-600">
                <MessageSquare className="h-3 w-3 mr-1" />
                Use Script
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Features */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader className="text-center">
              <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <CardTitle className="text-base">Trusted Contacts</CardTitle>
              <CardDescription className="text-xs">
                Manage emergency contacts
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader className="text-center">
              <Settings className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <CardTitle className="text-base">Settings</CardTitle>
              <CardDescription className="text-xs">
                Customize your experience
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
}

