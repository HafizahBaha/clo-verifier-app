import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Year, Domain, Plo } from '../types';
import { YEAR_PROGRESSION, BLOOM_TAXONOMY_DATA, SOFT_SKILLS_DATA, PLO_DATA, SOFT_SKILL_PROGRESSION } from '../constants';

export async function analyzeCLO(clo: string, year: Year, targetPlos: string): Promise<AnalysisResult> {
  // PEMBETULAN: Memastikan ia membaca GEMINI_API_KEY atau API_KEY
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is missing. Please check Vercel Environment Variables.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  const prompt = `
    You are an expert in curriculum design based on MQF 2nd Edition Bloom Taxonomy...
    [Kandungan prompt anda yang lain dikekalkan...]
  `;

  const responseSchema = {
    // [Kandungan schema anda dikekalkan...]
  };

  try {
    const response = await ai.models.generateContent({
        // PEMBETULAN: Gunakan model yang lebih stabil jika preview bermasalah
        model: 'gemini-1.5-flash', 
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema,
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error: any) {
    // Tambah log yang lebih jelas untuk debug di Vercel
    console.error("Gemini API Error Details:", error?.message || error);
    throw new Error(`Analysis failed: ${error?.message || "Internal AI Error"}`);
  }
}
