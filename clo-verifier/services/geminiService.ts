import { GoogleGenAI } from "@google/genai";

export async function analyzeCLO(clo: string, year: any, targetPlos: string): Promise<any> {
  // Kita guna 'VITE_' prefix kerana ini adalah standard rasmi Vite
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("API Key tidak dijumpai di Vercel/Vite.");
  }

  const genAI = new GoogleGenAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Analyze this CLO for Year ${year}: "${clo}" targeting PLOs: "${targetPlos}". Return JSON only.`;

  try {
    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text());
  } catch (error: any) {
    throw new Error(error.message);
  }
}
