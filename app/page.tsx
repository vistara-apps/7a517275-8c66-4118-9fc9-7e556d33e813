'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Header } from '@/components/Header';
import { GuideCard } from '@/components/GuideCard';
import { ScriptButton } from '@/components/ScriptButton';
import { RecordButton } from '@/components/RecordButton';
import { ShareButton } from '@/components/ShareButton';
import { ContactSelector } from '@/components/ContactSelector';
import { US_STATES, EMERGENCY_SCRIPTS, SAMPLE_RIGHTS_GUIDE } from '@/lib/constants';
import { RightsGuide, AppState } from '@/lib/types';
import { MapPin, Globe, Shield, Mic, Users, BookOpen, AlertTriangle, ChevronDown } from 'lucide-react';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [appState, setAppState] = useState<AppState>({
    user: null,
    currentIncident: null,
    recordingState: 'idle',
    selectedState: 'California',
    selectedLanguage: 'en'
  });
  const [activeTab, setActiveTab] = useState<'guide' | 'scripts' | 'record' | 'contacts'>('guide');
  const [showStateSelector, setShowStateSelector] = useState(false);

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleStateChange = (state: string) => {
    setAppState(prev => ({ ...prev, selectedState: state }));
    setShowStateSelector(false);
  };

  const handleLanguageToggle = () => {
    setAppState(prev => ({ 
      ...prev, 
      selectedLanguage: prev.selectedLanguage === 'en' ? 'es' : 'en' 
    }));
  };

  const currentGuide: RightsGuide = {
    guideId: '1',
    state: appState.selectedState,
    content: SAMPLE_RIGHTS_GUIDE,
    language: appState.selectedLanguage,
    lastUpdated: new Date()
  };

  const currentScripts = EMERGENCY_SCRIPTS[appState.selectedLanguage];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="max-w-md mx-auto px-4 py-6">
        <Header />

        {/* Location and Language Controls */}
        <div className="glass-card p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-purple-400" />
              <span className="text-sm text-white text-opacity-70">Current Location</span>
            </div>
            <button
              onClick={handleLanguageToggle}
              className="flex items-center space-x-1 px-3 py-1 bg-white bg-opacity-20 rounded-full text-xs"
            >
              <Globe className="h-3 w-3" />
              <span>{appState.selectedLanguage === 'en' ? 'EN' : 'ES'}</span>
            </button>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowStateSelector(!showStateSelector)}
              className="w-full flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg border border-white border-opacity-30"
            >
              <span className="font-medium text-white">{appState.selectedState}</span>
              <ChevronDown className={`h-4 w-4 text-white transition-transform duration-200 ${showStateSelector ? 'rotate-180' : ''}`} />
            </button>
            
            {showStateSelector && (
              <div className="absolute top-full left-0 right-0 mt-2 max-h-60 overflow-y-auto bg-white bg-opacity-95 backdrop-blur-lg rounded-lg border border-white border-opacity-30 z-10">
                {US_STATES.map((state) => (
                  <button
                    key={state}
                    onClick={() => handleStateChange(state)}
                    className="w-full text-left px-4 py-2 text-gray-800 hover:bg-purple-100 transition-colors duration-200"
                  >
                    {state}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="glass-card p-2 mb-6">
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'guide', icon: BookOpen, label: 'Guide' },
              { id: 'scripts', icon: Shield, label: 'Scripts' },
              { id: 'record', icon: Mic, label: 'Record' },
              { id: 'contacts', icon: Users, label: 'Contacts' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col items-center space-y-1 p-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-purple-500 bg-opacity-30 text-white'
                    : 'text-white text-opacity-70 hover:text-opacity-100 hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {activeTab === 'guide' && (
            <div className="space-y-6">
              <GuideCard
                guide={currentGuide}
                state={appState.selectedState}
                language={appState.selectedLanguage}
              />
              
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-purple-400" />
                  <span>Your Rights</span>
                </h3>
                <div className="space-y-3">
                  {currentGuide.content.yourRights.map((right, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-white text-opacity-90 text-sm">{right}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  <span>Important Notes</span>
                </h3>
                <div className="space-y-3">
                  {currentGuide.content.importantNotes.map((note, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-white text-opacity-90 text-sm">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scripts' && (
            <div className="space-y-4">
              <div className="glass-card p-4">
                <h3 className="font-semibold text-white mb-2">Emergency Scripts</h3>
                <p className="text-sm text-white text-opacity-70">
                  Pre-written phrases to help you communicate your rights clearly
                </p>
              </div>
              
              <ScriptButton
                scenario="Basic Rights"
                script={currentScripts.basic}
                variant="primary"
              />
              
              <ScriptButton
                scenario="Traffic Stop"
                script={currentScripts.traffic}
                variant="secondary"
              />
              
              <ScriptButton
                scenario="Detention"
                script={currentScripts.detention}
                variant="primary"
              />
              
              <ScriptButton
                scenario="Search Refusal"
                script={currentScripts.search}
                variant="secondary"
              />
            </div>
          )}

          {activeTab === 'record' && (
            <div className="space-y-6">
              <RecordButton
                onStartRecording={() => console.log('Recording started')}
                onStopRecording={() => console.log('Recording stopped')}
                onPauseRecording={() => console.log('Recording paused')}
              />
              
              <ShareButton
                incidentSummary="Test incident summary for sharing"
                onShare={(contacts) => console.log('Shared with:', contacts)}
              />
              
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4">Recording Tips</h3>
                <div className="space-y-3 text-sm text-white text-opacity-90">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                    <p>Keep your phone visible and announce you are recording</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                    <p>Stay calm and follow lawful orders</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                    <p>Recording is automatically saved to secure storage</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="space-y-6">
              <ContactSelector
                selectedContacts={['1', '2']}
                onSelectionChange={(contacts) => console.log('Selected contacts:', contacts)}
              />
              
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4">Emergency Sharing</h3>
                <div className="space-y-3 text-sm text-white text-opacity-90">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <p>Incident summaries are automatically generated</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <p>Trusted contacts receive location and time details</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <p>All data is encrypted and secure</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Emergency Footer */}
        <div className="mt-8 glass-card p-4 text-center">
          <p className="text-sm text-white text-opacity-70 mb-2">
            In case of emergency, call 911
          </p>
          <p className="text-xs text-white text-opacity-60">
            RightsGuard is for informational purposes only and does not constitute legal advice
          </p>
        </div>
      </div>
    </div>
  );
}
