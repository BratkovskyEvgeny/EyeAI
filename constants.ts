
import { AppMode, ModeConfig } from './types';

export const THEME_COLORS = {
  primary: '#1a237e', // Dark Blue
  secondary: '#ffffff', // White
  text: '#000000', // Black
  border: '#424242', // Dark Gray
  focus: '#FCD34D', // Yellow
};

export const MODES: Record<string, ModeConfig> = {
  [AppMode.SCENE]: {
    id: AppMode.SCENE,
    label: "Scene & Surroundings",
    description: "Layout, obstacles & safety",
    icon: "Map", // Changed to Map/Compass feel
    demoImage: "https://picsum.photos/id/164/800/600",
    prompt: `Analyze the image for a visually impaired user.
1. State location/room type immediately.
2. Describe spatial layout (ahead, left, right).
3. PRIORITIZE obstacles (stairs, cords, uneven floor).
4. Briefly describe lighting and exits.
Format as a natural English narrative. Keep under 200 words.
IMPORTANT: Ensure the response ends with a complete sentence.`
  },
  [AppMode.TEXT]: {
    id: AppMode.TEXT,
    label: "Text Reader",
    description: "Read documents & signs",
    icon: "BookOpen",
    demoImage: "https://picsum.photos/id/367/800/600",
    prompt: `Perform Optical Character Recognition (OCR). 
1. Extract ALL visible text verbatim.
2. Translate to English if needed.
3. Identify document type (menu, sign, screen).
4. Read logically top-to-bottom.
Output clear English text only. Ensure the response ends with a complete sentence.`
  },
  [AppMode.ITEM]: {
    id: AppMode.ITEM,
    label: "Identify Item",
    description: "Objects, products & labels",
    icon: "Search", // Universal search/identify
    demoImage: "https://picsum.photos/id/429/800/600",
    prompt: `Identify the main item(s).
1. Commercial product: brand, name, flavor, critical label info.
2. General object: shape, size, material, color.
3. Barcodes/Prices: read numbers.
4. State location/condition.
Provide a comprehensive English description under 200 words.
IMPORTANT: Ensure the response ends with a complete sentence.`
  },
  [AppMode.CLOTHING]: {
    id: AppMode.CLOTHING,
    label: "Clothing & Colors",
    description: "Style, colors & matching",
    icon: "Shirt",
    demoImage: "https://picsum.photos/id/823/800/800",
    prompt: `Analyze clothing and colors.
1. Identify garments.
2. Describe EXACT colors (e.g., "navy blue").
3. Describe patterns and style.
4. Assess matching/clashing.
Provide detailed English fashion advice under 200 words.
IMPORTANT: Ensure the response ends with a complete sentence.`
  }
};
