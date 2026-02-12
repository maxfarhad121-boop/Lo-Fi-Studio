import { GoogleGenAI } from "@google/genai";
import { ArtStyle, Mood } from '../types';

const getAiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set process.env.API_KEY.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateThumbnailImage = async (
  prompt: string,
  style: ArtStyle,
  mood: Mood
): Promise<string> => {
  const ai = getAiClient();
  
  // Construct a detailed prompt for the image model
  const fullPrompt = `A high quality, detailed youtube thumbnail background of ${prompt}. 
  Style: ${style}. 
  Atmosphere: ${mood}, lo-fi aesthetic, relaxing, atmospheric lighting. 
  No text, no watermarks. 16:9 aspect ratio.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: fullPrompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          numberOfImages: 1
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};

export const generateCreativePrompt = async (topic: string = "lo-fi study"): Promise<string> => {
  const ai = getAiClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a single, descriptive, creative scene description for a Lo-Fi hip hop background image based on the topic: "${topic}". 
      Keep it under 30 words. Focus on visual details like lighting, weather, and setting. 
      Do not include "Make an image of" or similar prefixes. Just the scene description.`,
    });
    
    return response.text?.trim() || "A cozy room with rain outside the window.";
  } catch (error) {
    console.error("Gemini Text Gen Error:", error);
    return "A cozy room with a cat sleeping on a desk.";
  }
};
