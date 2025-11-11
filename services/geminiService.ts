import { Review } from '../types';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Utility to convert a File object to a base64 string
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};


const getGenAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API key is not set. Please set the API_KEY environment variable.");
  }
  return new GoogleGenAI({ apiKey });
}

export const summarizeReviewsWithAI = async (
  movieTitle: string,
  moviePlot: string,
  reviews: Review[]
): Promise<string> => {
  try {
    const ai = getGenAI();
    const reviewTexts = reviews.map(r => `- "${r.text}" (Rating: ${r.rating}/5)`).join('\n');
    const prompt = `
      Movie Title: ${movieTitle}
      Movie Plot: ${moviePlot}

      User Reviews:
      ${reviewTexts}

      Based on the movie's plot and the user reviews provided, generate a concise, neutral summary of the audience's reception. 
      Mention the key positive aspects (like visuals, acting) and any common criticisms. 
      Keep it to one paragraph.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API for review summary:", error);
    if (error instanceof Error && (error.message.includes('API key not valid') || error.message.includes('API key is not set'))) {
        return "Could not generate AI summary. The API key is invalid or missing.";
    }
    return "An error occurred while generating the AI summary. Please try again later.";
  }
};


export const analyzeImageWithAI = async (
    base64Data: string,
    mimeType: string
): Promise<string> => {
    try {
        const ai = getGenAI();

        const imagePart = {
            inlineData: {
                data: base64Data,
                mimeType: mimeType,
            },
        };
        const textPart = {
            text: "Analyze this movie poster, screenshot, or related image. Describe the visual elements, characters, setting, and mood. If there's any text, identify it. Based on the image, what movie do you think this is from, and what might its plot be about? Provide your analysis in well-structured markdown."
        };

        const response: GenerateContentResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: { parts: [imagePart, textPart] },
        });

        return response.text;

    } catch (error) {
        console.error("Error calling Gemini API for image analysis:", error);
        if (error instanceof Error && (error.message.includes('API key not valid') || error.message.includes('API key is not set'))) {
            return "Could not analyze the image. The API key is invalid or missing.";
        }
        return "An error occurred while analyzing the image. Please try again later.";
    }
}