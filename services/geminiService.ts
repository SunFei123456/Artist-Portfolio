import { GoogleGenAI, Type } from "@google/genai";

// Initialize the client
// Note: In a production environment, key management should be more secure.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes an uploaded image sketch and provides an artistic critique.
 */
export const analyzeSketch = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      You are a world-renowned art critic and kind mentor. 
      I am showing you a sketch or painting I am working on. 
      
      Please provide a response that includes:
      1. An artistic interpretation of what you see (mood, subject).
      2. Comments on the technique (composition, lighting, stroke).
      3. One poetic sentence summarizing the essence of the piece.
      
      Format the response as clean Markdown. Use headings like "## Interpretation", "## Technique", "## The Essence".
      Keep the tone encouraging, sophisticated, and artistic.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    return response.text || "The muse is silent. Please try again.";
  } catch (error) {
    console.error("Error analyzing sketch:", error);
    throw new Error("Failed to connect to the creative spirit (API Error).");
  }
};

/**
 * Generates a poetic description for a gallery artwork based on its metadata.
 */
export const generatePoeticDescription = async (title: string, medium: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `Write a very short, abstract, and poetic 2-sentence description for a painting titled "${title}" made with ${medium}. Do not describe the visual literal details, describe the *feeling* and *atmosphere*.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "A silent masterpiece.";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "Where words fail, art speaks.";
  }
};
