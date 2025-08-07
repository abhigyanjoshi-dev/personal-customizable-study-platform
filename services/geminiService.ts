import { GoogleGenAI, Type } from '@google/genai';
import { VideoScript, ScriptConfig, ImageConfig } from '../types';

const getAiClient = (apiKey: string): GoogleGenAI => {
    if (!apiKey) {
        throw new Error("The API key is missing. Please provide a valid Google AI API key.");
    }
    return new GoogleGenAI({ apiKey });
};

const scriptSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "The engaging title of the video." },
        summary: { type: Type.STRING, description: "A one-paragraph summary of the video's content." },
        scenes: {
            type: Type.ARRAY,
            description: "An array of scenes that make up the video.",
            items: {
                type: Type.OBJECT,
                properties: {
                    scene: { type: Type.INTEGER, description: "The sequential number of the scene, starting from 1." },
                    narration: { type: Type.STRING, description: "The voiceover script for this scene." },
                    visuals: { type: Type.STRING, description: "A detailed description of the visuals for image generation." },
                    camera_movement: { type: Type.STRING, description: "Suggested camera movement from the list: 'Static Shot', 'Zoom In', 'Zoom Out', 'Pan Left', 'Pan Right'." },
                },
                required: ["scene", "narration", "visuals", "camera_movement"],
            },
        },
    },
    required: ["title", "summary", "scenes"],
};


/**
 * Generates a video script by calling the Google AI API.
 * @param config The script configuration.
 * @param apiKey The user-provided Google AI API key.
 * @returns A promise that resolves to the generated VideoScript.
 */
export async function generateScriptForTopic(config: ScriptConfig, apiKey: string): Promise<VideoScript> {
    const ai = getAiClient(apiKey);
    try {
        const { topic, subject, language, style, length, age } = config;

        const prompt = `
You are an expert educational content creator. Your task is to generate a script for a short video.

**Video Topic:** "${topic}"
**Subject:** "${subject}"
**Target Audience Age:** ${age}
**Language for narration:** ${language.name} (${language.code})
**Visual Style:** "${style}"
**Target Video Length:** Approximately ${length} minutes.

**Instructions:**
1.  **Title:** Create a concise and engaging title for the video.
2.  **Summary:** Write a brief, one-paragraph summary of what the video will cover.
3.  **Scenes:**
    *   Break down the topic into logical scenes. The number of scenes should be appropriate for a ${length}-minute video. A good rule of thumb is 3-5 scenes per minute of video.
    *   For each scene, you must provide:
        *   \`scene\`: The sequential number of the scene, starting with 1.
        *   \`narration\`: The voiceover script. It should be clear, easy to understand for a ${age}-year-old, and spoken in ${language.name}.
        *   \`visuals\`: A detailed description of what should be shown on screen. This description will be used to generate an image. Be specific about subjects, setting, colors, and composition. The style should be "${style}".
        *   \`camera_movement\`: Suggest a simple camera movement. Must be one of: "Static Shot", "Zoom In", "Zoom Out", "Pan Left", "Pan Right".

Your entire response MUST be in the JSON format specified by the schema. Do not include any markdown formatting like \`\`\`json.
`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: scriptSchema,
            },
        });

        const scriptText = response.text.trim();
        const script = JSON.parse(scriptText) as VideoScript;

        if (!script.title || !script.scenes || !Array.isArray(script.scenes)) {
            throw new Error("Invalid data structure received from the AI model.");
        }
        
        return script;

    } catch (error) {
        console.error('Error generating script:', error);
        let errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        if (errorMessage.toLowerCase().includes('api key not valid')) {
            errorMessage = 'Your API key appears to be invalid. Please check it and try again.';
        }
        throw new Error(`Failed to generate script: ${errorMessage}`);
    }
}


/**
 * Generates an image by calling the Google AI API.
 * @param visuals The detailed description of the visuals for the scene.
 * @param topic The overall topic of the video.
 * @param config The image quality and style configuration.
 * @param apiKey The user-provided Google AI API key.
 * @returns A promise that resolves to the image URL (a base64 data URI).
 */
export async function generateImageForVisual(
    visuals: string,
    topic: string,
    config: ImageConfig,
    apiKey: string,
): Promise<string> {
    const ai = getAiClient(apiKey);
    try {
        const { style, quality } = config;

        const prompt = `
**Primary Visual Description:** "${visuals}"

**Overall Video Topic:** "${topic}"
**Artistic Style:** Create the image in a ${style} style.
**Image Quality:** Aim for ${quality} quality visuals.

**Instructions:**
Generate a single, high-quality, visually compelling image that accurately represents the 'Primary Visual Description'. The image should be suitable as a frame in an educational video about the 'Overall Video Topic'. The artistic style must be strictly adhered to. Avoid including any text, watermarks, or logos in the image.
`;
        const imageResponse = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9'
            },
        });

        if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
            throw new Error("Image generation failed, no images returned.");
        }

        const base64Image = imageResponse.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/jpeg;base64,${base64Image}`;

        return imageUrl;

    } catch (error) {
        console.error('Error generating image:', error);
        let errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
         if (errorMessage.toLowerCase().includes('rate limit exceeded')) {
            throw new Error('Image generation failed due to API rate limits. Please wait a moment and try again.');
        }
        if (errorMessage.toLowerCase().includes('api key not valid')) {
            errorMessage = 'Your API key appears to be invalid. Please check it and try again.';
        }
        throw new Error(`Failed to generate image for "${visuals}": ${errorMessage}`);
    }
}
