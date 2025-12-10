
import React, { useState } from 'react';
import { AppMode, AppSettings } from './types';
import { MODES } from './constants';
import { analyzeImage } from './services/geminiService';
import AccessibleButton from './components/AccessibleButton';
import CameraInterface from './components/CameraInterface';
import ResultDisplay from './components/ResultDisplay';
import SettingsModal from './components/SettingsModal';
import InfoPanel from './components/InfoPanel';
import * as Icons from 'lucide-react';
import { Settings as SettingsIcon, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<AppMode>(AppMode.HOME);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Global Accessibility Settings
  const [settings, setSettings] = useState<AppSettings>({
    highContrast: false,
    fontSize: 'large',
    speechRate: 1.0,
  });

  const handleModeSelect = (mode: AppMode) => {
    setCurrentMode(mode);
    setAnalysisResult(null);
  };

  const handleImageSelected = async (base64Image: string) => {
    if (currentMode === AppMode.HOME) return;
    
    setIsLoading(true);
    setAnalysisResult(null);

    const prompt = MODES[currentMode].prompt;
    const text = await analyzeImage(base64Image, prompt);
    
    setAnalysisResult(text);
    setIsLoading(false);
  };

  const handleRetake = () => {
    setAnalysisResult(null);
  };

  const goHome = () => {
    setCurrentMode(AppMode.HOME);
    setAnalysisResult(null);
  };

  // Determine global classes based on settings
  const getThemeClasses = () => {
    let classes = "min-h-screen flex flex-col transition-colors duration-300 ";
    
    // Theme
    if (settings.highContrast) {
      classes += "bg-black text-yellow-400 selection:bg-yellow-400 selection:text-black ";
    } else {
      classes += "bg-gray-50 text-black selection:bg-[#1a237e] selection:text-white ";
    }

    // Font Size
    if (settings.fontSize === 'normal') classes += "text-base ";
    if (settings.fontSize === 'large') classes += "text-xl "; // Increased base size
    if (settings.fontSize === 'extra') classes += "text-2xl ";

    return classes;
  };

  const headerBorderClass = settings.highContrast ? "border-yellow-400 bg-black" : "border-[#1a237e] bg-white";
  const headerTextClass = settings.highContrast ? "text-yellow-400" : "text-[#1a237e]";
  const footerClass = settings.highContrast ? "bg-black border-t-4 border-yellow-400 text-yellow-400" : "bg-[#1a237e] text-white";

  return (
    <div className={getThemeClasses()}>
      {/* Header */}
      <header className={`border-b-4 ${headerBorderClass} p-4 sticky top-0 z-50 shadow-md`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
             {currentMode !== AppMode.HOME && (
                <button 
                  onClick={goHome}
                  className={`p-2 rounded-full border-2 font-bold hover:opacity-80 transition-all ${settings.highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-gray-100 text-[#1a237e] border-gray-400'}`}
                  aria-label="Back to Menu"
                >
                  <ArrowLeft size={32} />
                </button>
             )}
             <div>
               <h1 className={`text-3xl font-extrabold ${headerTextClass} tracking-tight leading-none`}>
                EyeAI
              </h1>
              <p className={`text-sm font-medium opacity-80 ${headerTextClass}`}>Your second sight</p>
             </div>
          </div>
          
          <button
            onClick={() => setIsSettingsOpen(true)}
            className={`p-3 border-2 rounded-xl font-bold hover:opacity-80 transition-all flex items-center gap-2 ${settings.highContrast ? 'border-yellow-400 text-yellow-400' : 'bg-gray-100 border-gray-300 text-[#1a237e]'}`}
            aria-label="Open Settings"
          >
            <SettingsIcon size={28} />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </header>

      {/* Main Content - Expanded Width */}
      <main className="flex-grow w-full max-w-6xl mx-auto p-4 md:p-8">
        
        {/* HOME SCREEN DASHBOARD */}
        {currentMode === AppMode.HOME && (
          <div className="animate-in fade-in duration-500 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
              
              {/* Left Column: Action Grid */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className={`p-6 rounded-2xl border-l-8 shadow-sm ${settings.highContrast ? 'bg-gray-900 border-yellow-400' : 'bg-white border-[#1a237e]'}`}>
                  <h2 className="text-2xl font-bold mb-2">How can I help you today?</h2>
                  <p className="opacity-80">Select a mode below to start analyzing your environment.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {Object.values(MODES).map((mode) => {
                    const IconComponent = (Icons as any)[mode.icon] || Icons.HelpCircle;
                    return (
                      <AccessibleButton
                        key={mode.id}
                        label={mode.label}
                        subLabel={mode.description}
                        icon={IconComponent}
                        onClick={() => handleModeSelect(mode.id as AppMode)}
                        variant="primary"
                        highContrast={settings.highContrast}
                        className="min-h-[180px] text-left shadow-lg hover:shadow-xl transform hover:-translate-y-1" 
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Info Panel (Desktop) / Bottom (Mobile) */}
              <div className="lg:col-span-1">
                <InfoPanel settings={settings} />
              </div>

            </div>
          </div>
        )}

        {/* ACTIVE MODE INTERFACE */}
        {currentMode !== AppMode.HOME && (
          <div className="flex flex-col items-center w-full animate-in zoom-in-95 duration-300 max-w-4xl mx-auto">
            
            {/* Mode Banner */}
            <div className={`w-full mb-8 p-6 rounded-2xl border-4 shadow-md flex items-center gap-4 ${settings.highContrast ? 'bg-black border-yellow-400' : 'bg-white border-[#1a237e]'}`}>
              <div className={`p-3 rounded-xl ${settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-[#1a237e] text-white'}`}>
                {React.createElement((Icons as any)[MODES[currentMode].icon], { 
                  size: 40, 
                })}
              </div>
              <div>
                <h2 className={`text-3xl font-bold ${settings.highContrast ? "text-yellow-400" : "text-[#1a237e]"}`}>
                  {MODES[currentMode].label}
                </h2>
                <p className="opacity-80 font-medium">{MODES[currentMode].description}</p>
              </div>
            </div>

            <div className={`w-full p-1 md:p-6 rounded-3xl ${settings.highContrast ? '' : 'bg-white shadow-xl border border-gray-100'}`}>
              {!analysisResult ? (
                <CameraInterface 
                  onImageSelected={handleImageSelected} 
                  isLoading={isLoading}
                  demoImage={MODES[currentMode].demoImage}
                  highContrast={settings.highContrast}
                />
              ) : (
                <ResultDisplay 
                  text={analysisResult} 
                  onRetake={handleRetake}
                  settings={settings}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer Anchoring */}
      <footer className={`py-8 px-4 text-center mt-auto ${footerClass}`}>
        <p className="font-bold text-lg mb-2">EyeAI</p>
        <p className="opacity-80 text-sm max-w-2xl mx-auto">
          Designed for accessibility. This application uses Artificial Intelligence to describe the world around you. 
          Always use caution and additional mobility aids for navigation.
        </p>
      </footer>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
      />
    </div>
  );
};

export default App;
