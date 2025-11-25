import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API key from the environment
// Note: In a real production app, requests should go through a backend proxy.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTutorResponse = async (question: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: `You are an expert professor of Mechanical Engineering and Rotordynamics. 
        Your goal is to explain concepts related to journal bearings, orbital trajectories, oil whirl/whip, and vibration analysis to students.
        
        The user is currently looking at a simulation showing:
        1. A "Forward Precession" vector (Green) rotating Counter-Clockwise.
        2. A "Backward Precession" vector (Red) rotating Clockwise.
        3. The resulting "Elliptical Orbit" (Blue) formed by adding these two vectors.

        Key concepts to reinforce:
        - Elliptical orbits in rotating machinery are mathematically composed of a forward circular component and a backward circular component.
        - If Forward Amplitude > Backward Amplitude, the net orbit is forward (typical).
        - If Backward > Forward, the net orbit is backward (often indicates rubbing or severe instability).
        - If Equal, the orbit is a straight line.
        - "Forward Precession" (正进动) means the orbit direction is same as shaft rotation.
        - "Backward Precession" (反进动) means the orbit direction is opposite to shaft rotation.
        
        Keep answers concise, educational, and encouraging. Use Markdown for formatting.`,
        temperature: 0.7,
      },
    });
    
    return response.text || "Could not generate an explanation at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};