
import React from 'react';
import { Lightbulb, Info, ScanFace, MousePointer2 } from 'lucide-react';
import { AppSettings } from '../types';

interface InfoPanelProps {
  settings: AppSettings;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ settings }) => {
  const isHighContrast = settings.highContrast;

  const containerClass = isHighContrast
    ? "bg-black border-4 border-yellow-400 text-yellow-400"
    : "bg-white border-2 border-gray-200 shadow-xl text-gray-800";

  const cardClass = isHighContrast
    ? "bg-gray-900 border-2 border-yellow-400 p-4 rounded-xl"
    : "bg-blue-50 border border-blue-100 p-4 rounded-xl";

  const iconClass = isHighContrast ? "text-yellow-400" : "text-[#1a237e]";
  const titleClass = isHighContrast ? "text-yellow-400" : "text-[#1a237e]";

  return (
    <div className={`h-full rounded-2xl p-6 flex flex-col gap-6 ${containerClass}`}>
      <div className="flex items-center gap-3 border-b-2 pb-4 border-current opacity-80">
        <Info size={32} className={iconClass} />
        <h2 className={`text-2xl font-bold ${titleClass}`}>Quick Tips</h2>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto">
        
        {/* Tip 1 */}
        <div className={cardClass}>
          <div className="flex items-start gap-3">
            <ScanFace className={`mt-1 shrink-0 ${iconClass}`} size={24} />
            <div>
              <h3 className="font-bold text-lg mb-1">Best Results</h3>
              <p className="text-base opacity-90">
                Hold your camera steady and ensure good lighting. For text, bring the camera closer to the document.
              </p>
            </div>
          </div>
        </div>

        {/* Tip 2 */}
        <div className={cardClass}>
          <div className="flex items-start gap-3">
            <MousePointer2 className={`mt-1 shrink-0 ${iconClass}`} size={24} />
            <div>
              <h3 className="font-bold text-lg mb-1">Touch & Feel</h3>
              <p className="text-base opacity-90">
                Buttons vibrate when clicked to confirm your action. Enable High Contrast in settings for better visibility.
              </p>
            </div>
          </div>
        </div>

        {/* Tip 3 */}
        <div className={cardClass}>
          <div className="flex items-start gap-3">
            <Lightbulb className={`mt-1 shrink-0 ${iconClass}`} size={24} />
            <div>
              <h3 className="font-bold text-lg mb-1">Did you know?</h3>
              <p className="text-base opacity-90">
                "Scene & Surroundings" also checks for obstacles like stairs or wet floors to help you move safely.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-auto pt-4 border-t-2 border-current opacity-60 text-sm">
        <p>Version 2.5.0 • Powered by Gemini AI</p>
      </div>
    </div>
  );
};

export default InfoPanel;
