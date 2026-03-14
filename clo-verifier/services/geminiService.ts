import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Year, Domain } from '../types';
import { BLOOM_TAXONOMY_DATA, SOFT_SKILLS_DATA, PLO_DATA, SOFT_SKILL_PROGRESSION } from '../constants';

export async function analyzeCLO(clo: string, year: Year, targetPlos: string): Promise<AnalysisResult> {
  // Membaca key yang Prof dah set kat Vercel tadi
  const apiKey = AiZaSyBXhcqtlK5qva1Zqw03AaCVPV_coUlJaUc;

  if (!apiKey) {
    throw new Error("API Key tidak dijumpai. Sila pastikan VITE_GEMINI_API_KEY telah di-set di Vercel.");
  }

  const genAI = new GoogleGenAI(apiKey);

  const prompt = `
    You are an expert in curriculum design based on MQF 2nd Edition.
    Task: Analyze the following CLO for an undergraduate program.

    **Data Context:**
    - PLO List: ${JSON.stringify(PLO_DATA)}
    - Bloom Taxonomy: ${JSON.stringify(BLOOM_TAXONOMY_DATA)}
    - Soft Skills: ${JSON.stringify(SOFT_SKILLS_DATA)}
    - Year Progression: ${JSON.stringify(SOFT_SKILL_PROGRESSION)}

    **Analysis Request:**
    - CLO: "${clo}"
    - Target PLO(s): "${targetPlos}"
    - Year: "${year}"

    Return a JSON object following the required AnalysisResult structure.
    Include: identifiedVerbs, identifiedDomain, identifiedLevel (code & name), isCompliant (boolean), feedback, suggestions, ploAnalysis, bestPloSuggestion, softSkillsSuggestions, and suggestedClos.
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return JSON.parse(text) as AnalysisResult;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(`Gagal menganalisis: ${error.message || "Sila cuba sebentar lagi."}`);
  }
}
