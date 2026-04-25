import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async generateSummary(jobTitle: string, skills: string[], experience: string) {
    try {
      const prompt = `Generate a professional resume summary for a ${jobTitle}. 
      Key skills: ${skills.join(", ")}. 
      Experience summary: ${experience}. 
      Keep it concise (3-4 sentences), impactful, and ATS-friendly. 
      Return only the summary text.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      return response.text || "";
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  },

  async improveBulletPoints(bulletPoints: string) {
    try {
      const prompt = `Identify the following resume bullet points and rewrite them to be more impactful using the STAR method (Situation, Task, Action, Result). 
      Make them professional and result-oriented. 
      Bullet points:
      ${bulletPoints}
      
      Return the improved bullet points separated by new lines.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      return response.text || "";
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  },

  async suggestSkills(jobTitle: string) {
    try {
      const prompt = `Suggest the top 10 relevant skills for a ${jobTitle} for a modern resume. 
      Return them as a comma-separated list only.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      const text = response.text || "";
      return text.split(",").map(skill => skill.trim());
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }
};
