
import { GoogleGenAI, Modality } from "@google/genai";

const apiKey = process.env.API_KEY;

// Initialize the client once
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeImage = async (
  base64Image: string, 
  prompt: string
): Promise<string> => {
  if (!ai) {
    throw new Error("API Key not configured");
  }

  // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
  const cleanBase64 = base64Image.split(',')[1] || base64Image;

  try {
    const model = "gemini-2.5-flash"; // Using flash for speed/responsiveness
    
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: prompt
          }
        ]
      },
      config: {
        // Higher temperature for more natural/descriptive language
        temperature: 0.7, 
        maxOutputTokens: 1500, // Optimized: 1500 prevents cut-offs but keeps speed reasonable
      }
    });

    return response.text || "I couldn't generate a description for this image. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I encountered an error while analyzing the image. Please try again or check your internet connection.";
  }
};

export const speakText = async (text: string): Promise<ArrayBuffer | null> => {
  if (!ai) return null;
  try {
    // Aggressive cleaning to ensure ONLY English words and numbers are spoken.
    // Removes all punctuation, symbols, markdown (stars, dashes, dots, etc).
    // Replaces them with spaces to prevent words from sticking together.
    const cleanedText = text
      .replace(/[^a-zA-Z0-9\s]/g, " ") // Replace ANYTHING that is not a letter, number or space with a space
      .replace(/\s+/g, " ") // Collapse multiple spaces into one
      .trim();

    if (!cleanedText) return null;

    // Generate speech using Gemini
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: cleanedText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // 'Kore' is a high-quality English voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      return bytes.buffer;
    }
    return null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
};
