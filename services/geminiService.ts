import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (lang: 'en' | 'ko') => `
You are an expert Art Director, Professional Photographer, and Prompt Engineer. Your task is to analyze images for digital content creators.
You must provide output strictly in JSON format.

Output Language Instructions:
${lang === 'ko' 
  ? '- Provide "mood", "moodDescription", "suggestions.fontPairings", "shootingTips", and "lightingAdvice" in KOREAN (Hangul).\n- Keep "colorNames" and "pinterestKeywords" in English.\n- "generativePrompt" MUST be in English.' 
  : '- Provide all text in English.'}

Analyze the image for:
1. Exact dominant hex colors.
2. Professional color names (e.g., "Slate Blue").
3. The overall mood (concise).
4. A short, one-sentence evocative description of the mood.
5. Suggestions for background colors.
6. Accent colors.
7. Font style pairings.
8. High-volume, relevant Pinterest keywords for SEO.
9. Actionable, technical shooting tips (lighting, angle, composition).
10. Specific lighting advice used in the shot.
11. "generativePrompt": A highly detailed, high-quality text-to-image prompt (optimized for Gemini Nano/Flash Image models) to recreate this exact image style, lighting, and composition. Include details about camera type, film stock (if applicable), lighting setup, and artistic style.

Response Schema:
{
  "mainColors": ["hex"],
  "colorNames": ["string"],
  "mood": "string",
  "moodDescription": "string",
  "suggestions": {
    "backgroundColor": ["hex"],
    "accentColors": ["hex"],
    "fontPairings": ["string"]
  },
  "pinterestKeywords": ["string"],
  "shootingTips": ["string"],
  "lightingAdvice": "string",
  "generativePrompt": "string"
}
`;

export const analyzeImageWithGemini = async (base64Image: string, mimeType: string, lang: 'en' | 'ko'): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Image,
              },
            },
            {
              text: "Analyze this image and provide a JSON response based on the system instructions.",
            },
          ],
        },
      ],
      config: {
        systemInstruction: getSystemInstruction(lang),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainColors: { type: Type.ARRAY, items: { type: Type.STRING } },
            colorNames: { type: Type.ARRAY, items: { type: Type.STRING } },
            mood: { type: Type.STRING },
            moodDescription: { type: Type.STRING },
            suggestions: {
              type: Type.OBJECT,
              properties: {
                backgroundColor: { type: Type.ARRAY, items: { type: Type.STRING } },
                accentColors: { type: Type.ARRAY, items: { type: Type.STRING } },
                fontPairings: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["backgroundColor", "accentColors", "fontPairings"],
            },
            pinterestKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            shootingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            lightingAdvice: { type: Type.STRING },
            generativePrompt: { type: Type.STRING },
          },
          required: ["mainColors", "colorNames", "mood", "suggestions", "pinterestKeywords", "shootingTips", "generativePrompt", "lightingAdvice", "moodDescription"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from AI");

    const parsedData = JSON.parse(text);

    // Sanity check to ensure required arrays exist to prevent UI crashes
    if (!parsedData.suggestions) {
        parsedData.suggestions = { backgroundColor: [], accentColors: [], fontPairings: [] };
    }
    
    return parsedData as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};