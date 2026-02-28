import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateMeditation(focus: string, mood: string, duration: number) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Generate a short, calming guided meditation script.
  Focus: ${focus}
  Current Mood: ${mood}
  Duration: Approximately ${duration} minutes of reading time.
  
  The script should be divided into short, impactful sentences or phrases that can be displayed one at a time.
  Format the output as a JSON object with a 'title' and a 'content' field.
  The 'content' field should be a single string where sentences are separated by '. '.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING },
        },
        required: ["title", "content"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
