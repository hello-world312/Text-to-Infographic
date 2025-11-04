
import { GoogleGenAI, Type } from "@google/genai";
import type { InfographicData } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const infographicSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "The main, catchy title for the infographic. Keep it concise, under 10 words."
        },
        blocks: {
            type: Type.ARRAY,
            description: "An array of content blocks that make up the infographic.",
            items: {
                type: Type.OBJECT,
                properties: {
                    type: {
                        type: Type.STRING,
                        description: "The type of content block. Can be 'heading', 'paragraph', 'list', or 'quote'.",
                        enum: ['heading', 'paragraph', 'list', 'quote']
                    },
                    content: {
                        type: Type.STRING,
                        description: "The text content for the block. For 'list' type, use a single string with items separated by a pipe '|'. For example: 'First item|Second item|Third item'."
                    },
                    icon: {
                        type: Type.STRING,
                        description: "A single, relevant keyword for an icon representing this block (e.g., 'idea', 'stats', 'lightbulb', 'chart-bar', 'quote', 'user'). Keep it to one word."
                    }
                },
                required: ["type", "content"]
            }
        },
        backgroundColor: {
            type: Type.STRING,
            description: "A dark, modern hex code for the background color (e.g., '#1A202C')."
        },
        textColor: {
            type: Type.STRING,
            description: "A light, readable hex code for the main text color that contrasts with the background (e.g., '#E2E8F0')."
        }
    },
    required: ["title", "blocks", "backgroundColor", "textColor"]
};


export const generateInfographic = async (text: string): Promise<InfographicData> => {
    const prompt = `
    Analyze the following text and transform it into a structured infographic format.
    Your goal is to extract the key information and organize it into logical blocks (headings, paragraphs, lists, quotes).
    
    RULES:
    1.  Create a main 'title' for the infographic.
    2.  Break down the content into a series of 'blocks'.
    3.  For each block, assign a 'type', provide the 'content', and suggest a simple, one-word 'icon' keyword.
    4.  If you identify a list, format its 'content' as a single string with items separated by a pipe character ('|').
    5.  Select a modern, dark hex code for 'backgroundColor' and a contrasting light hex code for 'textColor'.
    6.  The response MUST be a valid JSON object adhering to the provided schema.

    TEXT TO ANALYZE:
    ---
    ${text}
    ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: infographicSchema,
            },
        });
        
        const jsonString = response.text;
        const parsedData = JSON.parse(jsonString) as InfographicData;

        // Post-process list items
        parsedData.blocks = parsedData.blocks.map(block => {
            if (block.type === 'list' && typeof block.content === 'string') {
                return { ...block, content: block.content.split('|').map(item => item.trim()) };
            }
            return block;
        });

        return parsedData;

    } catch (error) {
        console.error("Error generating infographic data:", error);
        throw new Error("Failed to communicate with the AI model.");
    }
};
