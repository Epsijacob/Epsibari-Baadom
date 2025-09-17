
import { GoogleGenAI, Modality } from "@google/genai";
import type { UploadedImage, GeneratedResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateTryOnImage = async (
    personImage: UploadedImage,
    clothingImage: UploadedImage
): Promise<GeneratedResult> => {
    try {
        const prompt = 'Virtual try-on: Make the person in the first image wear the clothing from the second image. Maintain the person\'s original pose, face, and identity as closely as possible. The background should be simple and neutral, like a studio setting.';

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    { inlineData: { data: personImage.base64, mimeType: personImage.mimeType } },
                    { inlineData: { data: clothingImage.base64, mimeType: clothingImage.mimeType } },
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        const result: GeneratedResult = { image: null, text: null };

        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    result.image = part.inlineData.data;
                } else if (part.text) {
                    result.text = part.text;
                }
            }
        }

        if (!result.image) {
            throw new Error("API did not return an image. It might be due to safety policies or an issue with the prompt/images.");
        }

        return result;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error) {
            throw new Error(`Gemini API Error: ${error.message}`);
        }
        throw new Error("An unexpected error occurred while generating the image.");
    }
};
