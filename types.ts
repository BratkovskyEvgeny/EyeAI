export enum AppMode {
  HOME = 'HOME',
  SCENE = 'SCENE',       // Merged Scene + Nav
  TEXT = 'TEXT',         // Text Reader
  ITEM = 'ITEM',         // Merged Object + Shopping
  CLOTHING = 'CLOTHING'  // Clothing & Colors
}

export interface AnalysisResult {
  text: string;
  timestamp: number;
}

export interface TtsConfig {
  rate: number;
  volume: number;
  isPlaying: boolean;
}

export interface ModeConfig {
  id: AppMode;
  label: string;
  description: string;
  icon: string; // Icon name
  prompt: string;
  demoImage: string; // URL for demo
}

export interface AppSettings {
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'extra';
  speechRate: number; // 0.75 to 2.0
}