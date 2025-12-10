import React from 'react';
import { X, Type, Sun, Moon, Gauge, Check } from 'lucide-react';
import AccessibleButton from './AccessibleButton';
import { AppSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  // Determine styles based on current contrast setting
  const containerClass = settings.highContrast 
    ? "bg-black border-4 border-yellow-400 text-yellow-400" 
    : "bg-white border-4 border-[#1a237e] text-[#1a237e]";
    
  const headingClass = settings.highContrast ? "text-yellow-400" : "text-[#1a237e]";
  const sectionTitleClass = settings.highContrast ? "text-yellow-400 border-yellow-400" : "text-gray-800 border-gray-300";

  const handleFontSize = (size: 'normal' | 'large' | 'extra') => {
    onUpdateSettings({ ...settings, fontSize: size });
  };

  const handleContrast = (high: boolean) => {
    onUpdateSettings({ ...settings, highContrast: high });
  };

  const handleSpeed = (rate: number) => {
    onUpdateSettings({ ...settings, speechRate: rate });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh] p-6 ${containerClass}`}>
        
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-3xl font-bold ${headingClass}`}>Settings</h2>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg border-2 ${settings.highContrast ? 'border-yellow-400 hover:bg-yellow-900' : 'border-[#1a237e] hover:bg-gray-100'}`}
            aria-label="Close Settings"
          >
            <X size={32} />
          </button>
        </div>

        <div className="space-y-8">
          
          {/* FONT SIZE */}
          <div>
            <h3 className={`text-xl font-bold mb-3 border-b-2 pb-2 ${sectionTitleClass} flex items-center gap-2`}>
              <Type size={24} /> Text Size
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleFontSize('normal')}
                className={`p-4 rounded-lg font-bold border-2 transition-all ${
                  settings.fontSize === 'normal' 
                    ? (settings.highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-[#1a237e] text-white border-[#1a237e]')
                    : (settings.highContrast ? 'bg-transparent text-yellow-400 border-yellow-400' : 'bg-white text-black border-gray-300')
                }`}
              >
                Aa
                <span className="block text-sm font-normal mt-1">Normal</span>
              </button>
              <button
                onClick={() => handleFontSize('large')}
                className={`p-4 rounded-lg font-bold border-2 transition-all text-xl ${
                  settings.fontSize === 'large' 
                    ? (settings.highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-[#1a237e] text-white border-[#1a237e]')
                    : (settings.highContrast ? 'bg-transparent text-yellow-400 border-yellow-400' : 'bg-white text-black border-gray-300')
                }`}
              >
                Aa
                <span className="block text-sm font-normal mt-1">Large</span>
              </button>
              <button
                onClick={() => handleFontSize('extra')}
                className={`p-4 rounded-lg font-bold border-2 transition-all text-2xl ${
                  settings.fontSize === 'extra' 
                    ? (settings.highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-[#1a237e] text-white border-[#1a237e]')
                    : (settings.highContrast ? 'bg-transparent text-yellow-400 border-yellow-400' : 'bg-white text-black border-gray-300')
                }`}
              >
                Aa
                <span className="block text-sm font-normal mt-1">Huge</span>
              </button>
            </div>
          </div>

          {/* CONTRAST */}
          <div>
            <h3 className={`text-xl font-bold mb-3 border-b-2 pb-2 ${sectionTitleClass} flex items-center gap-2`}>
              <Sun size={24} /> Color Theme
            </h3>
            <div className="grid grid-cols-2 gap-4">
               <button
                onClick={() => handleContrast(false)}
                className={`p-4 rounded-lg font-bold border-2 transition-all flex flex-col items-center gap-2 ${
                  !settings.highContrast
                    ? 'bg-[#1a237e] text-white border-[#1a237e] ring-2 ring-offset-2 ring-[#1a237e]'
                    : 'bg-white text-black border-gray-300'
                }`}
              >
                <div className="w-full h-8 bg-white border border-gray-300 rounded mb-1"></div>
                Standard
              </button>
              <button
                onClick={() => handleContrast(true)}
                className={`p-4 rounded-lg font-bold border-2 transition-all flex flex-col items-center gap-2 ${
                  settings.highContrast
                    ? 'bg-yellow-400 text-black border-yellow-400 ring-2 ring-offset-2 ring-yellow-400'
                    : 'bg-black text-yellow-400 border-yellow-400'
                }`}
              >
                <div className="w-full h-8 bg-black border border-yellow-400 rounded mb-1"></div>
                High Contrast
              </button>
            </div>
          </div>

          {/* VOICE SPEED */}
          <div>
            <h3 className={`text-xl font-bold mb-3 border-b-2 pb-2 ${sectionTitleClass} flex items-center gap-2`}>
              <Gauge size={24} /> Voice Speed
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {[0.75, 1.0, 1.5, 2.0].map((rate) => (
                 <button
                 key={rate}
                 onClick={() => handleSpeed(rate)}
                 className={`p-3 rounded-lg font-bold border-2 transition-all ${
                   settings.speechRate === rate
                     ? (settings.highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-[#1a237e] text-white border-[#1a237e]')
                     : (settings.highContrast ? 'bg-transparent text-yellow-400 border-yellow-400' : 'bg-white text-black border-gray-300')
                 }`}
               >
                 {rate}x
               </button>
              ))}
            </div>
          </div>

          <AccessibleButton
            label="Close Settings"
            onClick={onClose}
            variant="primary"
            className="mt-6"
          />
          
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;