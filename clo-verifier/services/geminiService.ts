import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Year, Domain, Plo } from '../types';
import { YEAR_PROGRESSION, BLOOM_TAXONOMY_DATA, SOFT_SKILLS_DATA, PLO_DATA, SOFT_SKILL_PROGRESSION } from '../constants';

export async function analyzeCLO(clo: string, year: Year, targetPlos: string): Promise<AnalysisResult> {
  // PENTING: Vite menggunakan import.meta.env untuk membaca environment variables di frontend
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    console.error("VITE_GEMINI_API_KEY tidak dijumpai dalam persekitaran aplikasi.");
    throw new Error("Konfigurasi API tidak lengkap. Sila pastikan VITE_GEMINI_API_KEY telah ditetapkan di Vercel.");
  }

  const ai = new GoogleGenAI(apiKey);

  const prompt = `
    You are an expert in curriculum design based on MQF 2nd Edition Bloom Taxonomy, Soft Skills, and Programme Learning Outcome (PLO) Mapping for undergraduate studies.
    Your task is to provide a comprehensive analysis of a given Course Learning Outcome (CLO).

    **Guidelines & Data:**

    1.  **Programme Learning Outcomes (PLOs):**
        ${JSON.stringify(PLO_DATA)}

    2.  **Bloom's Taxonomy Rules (Undergraduate Level):**
        a. Year Progression:
           - Year 1: Cognitive(C1, C2), Affective(A1, A2), Psychomotor(P1, P2)
           - Year 2: Cognitive(C2, C3), Affective(A2, A3), Psychomotor(P2, P3)
           - Year 3: Cognitive(C3, C4), Affective(A2, A3), Psychomotor(P3, P4)
           - Year 4: Cognitive(C3, C4), Affective(A3), Psychomotor(P4)
        b. Key Clarifications (Overall UG Ceilings):
           - Cognitive (C): UG ceiling = C4 (Analysis). CLOs should not claim C5-C6.
           - Affective (A): UG ceiling = A3 (Valuing).
           - Psychomotor (P): UG ceiling = P4 (Mechanism).
        c. Compliance Check: Check that the identified level is compliant with both the specific year progression and the overall UG ceiling.

    3.  **Bloom's Taxonomy Verbs:**
        - Cognitive Domain: ${JSON.stringify(BLOOM_TAXONOMY_DATA[Domain.Cognitive])}
        - Affective Domain: ${JSON.stringify(BLOOM_TAXONOMY_DATA[Domain.Affective])}
        - Psychomotor Domain: ${JSON.stringify(BLOOM_TAXONOMY_DATA[Domain.Psychomotor])}

    4.  **Soft Skill Progression Guidelines:**
        ${JSON.stringify(SOFT_SKILL_PROGRESSION)}

    5.  **Specific Soft Skill Details:**
        ${JSON.stringify(SOFT_SKILLS_DATA)}
    
    **Analysis Request:**
    - CLO to Analyze: "${clo}"
    - Target PLO(s) for Mapping: "${targetPlos}"
    - Year of Study: "${year}"

    **Instructions:**
    Return a single JSON object with:
    1. identifiedVerbs (array)
    2. identifiedDomain (Cognitive/Affective/Psychomotor)
    3. identifiedLevel (code & name)
    4. isCompliant (boolean)
    5. feedback (string)
    6. ploAnalysis (array for each target PLO)
    7. bestPloSuggestion (top 2-3 PLOs)
    8. softSkillsSuggestions (array with compliance check)
    9. suggestedClos (2-3 revised versions following structure: Action Verb + Learning Statement + Context)

    Return ONLY JSON.
    `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      identifiedVerbs: { type: Type.ARRAY, items: { type: Type.STRING } },
      identifiedDomain: { type: Type.STRING },
      identifiedLevel: {
        type: Type.OBJECT,
        properties: {
          code: { type: Type.STRING },
          name: { type: Type.STRING },
        },
      },
      isCompliant: { type: Type.BOOLEAN },
      feedback: { type: Type.STRING },
      suggestions: { type: Type.STRING },
      ploAnalysis: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            code: { type: Type.STRING },
            isAligned: { type: Type.BOOLEAN },
            justification: { type: Type.STRING }
          },
          required: ['code', 'isAligned', 'justification']
        }
      },
      bestPloSuggestion: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            suggestedPlo: { type: Type.STRING },
            justification: { type: Type.STRING }
          },
          required: ['suggestedPlo', 'justification']
        }
      },
      softSkillsSuggestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            code: { type: Type.STRING },
            description: { type: Type.STRING },
            justification: { type: Type.STRING },
            isCompliant: { type: Type.BOOLEAN },
            complianceFeedback: { type: Type.STRING },
          },
          required: ['category', 'code', 'description', 'justification', 'isCompliant', 'complianceFeedback']
        }
      },
      suggestedClos: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            clo: { type: Type.STRING },
            justification: { type: Type.STRING }
          },
          required: ['clo', 'justification']
        }
      }
    },
    required: ['identifiedVerbs', 'identifiedDomain', 'identifiedLevel', 'isCompliant', 'feedback', 'suggestions', 'softSkillsSuggestions', 'ploAnalysis', 'bestPloSuggestion', 'suggestedClos'],
  };

  try {
    const model = ai.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return JSON.parse(text) as AnalysisResult;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(`Analysis failed: ${error.message || "Unknown error"}`);
  }
}
