
import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, Square, RotateCcw, Copy, Check, Loader2 } from 'lucide-react';
import AccessibleButton from './AccessibleButton';
import { speakText } from '../services/geminiService';
import { AppSettings } from '../types';

interface ResultDisplayProps {
  text: string;
  onRetake: () => void;
  settings: AppSettings;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ text, onRetake, settings }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const startTimeRef = useRef<number>(0);
  const pauseTimeRef = useRef<number>(0);

  // Styles based on settings
  const containerStyle = settings.highContrast 
    ? "bg-black border-4 border-yellow-400 text-yellow-400" 
    : "bg-gray-50 border-4 border-[#1a237e] text-black";

  // Helper to decode raw PCM data
  const decodePCMData = (buffer: ArrayBuffer, context: AudioContext): AudioBuffer => {
    const pcm16 = new Int16Array(buffer);
    const channelCount = 1;
    const sampleRate = 24000;
    const frameCount = pcm16.length;
    
    const audioBuffer = context.createBuffer(channelCount, frameCount, sampleRate);
    const channelData = audioBuffer.getChannelData(0);
    
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = pcm16[i] / 32768.0;
    }
    
    return audioBuffer;
  };

  // Update playback rate if playing
  useEffect(() => {
    if (sourceNodeRef.current && isPlaying) {
      sourceNodeRef.current.playbackRate.value = settings.speechRate;
    }
  }, [settings.speechRate, isPlaying]);

  // Initialize Audio
  useEffect(() => {
    const generateAudio = async () => {
      if (!text) return;
      setIsLoadingAudio(true);
      
      try {
        const audioData = await speakText(text);
        if (audioData) {
          const context = new (window.AudioContext || (window as any).webkitAudioContext)();
          audioContextRef.current = context;
          const decodedBuffer = decodePCMData(audioData, context);
          setAudioBuffer(decodedBuffer);
          playAudio(decodedBuffer, context);
        }
      } catch (err) {
        console.error("Audio generation failed", err);
      } finally {
        setIsLoadingAudio(false);
      }
    };

    generateAudio();

    return () => {
      stopAudio();
      if (audioContextRef.current?.state !== 'closed') {
        audioContextRef.current?.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const playAudio = (buffer: AudioBuffer, context: AudioContext, resumeTime = 0) => {
    if (sourceNodeRef.current) {
      try { sourceNodeRef.current.stop(); } catch (e) {}
    }

    const source = context.createBufferSource();
    source.buffer = buffer;
    
    // Apply speed setting
    source.playbackRate.value = settings.speechRate;

    source.connect(context.destination);
    
    source.onended = () => {
      setIsPlaying(false);
      pauseTimeRef.current = 0;
    };

    source.start(0, resumeTime);
    startTimeRef.current = context.currentTime - (resumeTime / settings.speechRate);
    sourceNodeRef.current = source;
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    if (!audioBuffer || !audioContextRef.current) return;

    if (isPlaying) {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.stop();
        sourceNodeRef.current = null;
        // Calculate paused position roughly
        pauseTimeRef.current = (audioContextRef.current.currentTime - startTimeRef.current) * settings.speechRate;
        setIsPlaying(false);
      }
    } else {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      playAudio(audioBuffer, audioContextRef.current, pauseTimeRef.current);
    }
  };

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      try { sourceNodeRef.current.stop(); } catch(e) {}
      sourceNodeRef.current = null;
    }
    pauseTimeRef.current = 0;
    setIsPlaying(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const indicatorColor = settings.highContrast ? "bg-yellow-400" : "bg-[#1a237e]";

  return (
    <div className="flex flex-col space-y-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* TTS Status Indicator */}
      <div className="h-8 flex justify-center items-center gap-2">
        {isPlaying ? (
          [0,1,2,3,4].map(i => (
             <div key={i} className={`w-2 ${indicatorColor} voice-bar`}></div>
          ))
        ) : (
          <span className="text-sm font-bold opacity-60 uppercase tracking-widest">Analysis Complete</span>
        )}
      </div>

      {/* Main Content Area */}
      <div 
        className={`${containerStyle} rounded-xl p-8 min-h-[300px] overflow-y-auto max-h-[60vh] shadow-inner`}
        role="region"
        aria-label="Analysis Results"
        tabIndex={0}
      >
        <p className="leading-relaxed whitespace-pre-wrap font-medium">
          {text}
        </p>
      </div>

      {/* Primary Voice Controls */}
      <div className="grid grid-cols-2 gap-4">
        <AccessibleButton 
          label={isLoadingAudio ? "Generating Voice..." : (isPlaying ? "Pause Voice" : "Read Aloud")} 
          icon={isLoadingAudio ? Loader2 : (isPlaying ? Pause : Play)} 
          onClick={handlePlayPause}
          variant="primary"
          highContrast={settings.highContrast}
          aria-pressed={isPlaying}
          disabled={isLoadingAudio && !audioBuffer}
          className={isLoadingAudio ? "animate-pulse" : ""}
        />
        <AccessibleButton 
          label="Stop Voice" 
          icon={Square} 
          onClick={stopAudio}
          variant="danger"
          highContrast={settings.highContrast}
        />
      </div>

      {/* Secondary Controls */}
      <div className="grid grid-cols-2 gap-4">
        <AccessibleButton 
          label={copied ? "Copied!" : "Copy Text"} 
          icon={copied ? Check : Copy}
          onClick={handleCopy}
          variant="secondary"
          highContrast={settings.highContrast}
          className="min-h-[60px]"
        />
        <AccessibleButton 
          label="Analyze New Photo" 
          icon={RotateCcw} 
          onClick={() => {
            stopAudio();
            onRetake();
          }}
          variant="secondary"
          highContrast={settings.highContrast}
          className="min-h-[60px]"
        />
      </div>
    </div>
  );
};

export default ResultDisplay;
