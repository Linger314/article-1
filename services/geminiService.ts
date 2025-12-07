import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
// Note: In a real production app, you might proxy this through a backend to protect the key,
// but for this client-side demo per instructions, we use the env variable directly.
const getAiClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API_KEY is missing from environment variables.");
        throw new Error("API_KEY is required.");
    }
    return new GoogleGenAI({ apiKey });
};

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:application/pdf;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export interface ExtractedMetadata {
  title: string;
  authors: string[];
  journal: string;
  abstract: string;
  publishDate?: string;
}

export const extractPaperMetadata = async (file: File): Promise<ExtractedMetadata> => {
  const ai = getAiClient();
  const model = "gemini-2.5-flash"; // Efficient for text processing

  const filePart = await fileToGenerativePart(file);

  const response = await ai.models.generateContent({
    model: model,
    contents: {
        parts: [
            filePart,
            { text: "Extract the following metadata from this academic paper PDF. If a field is not found, leave it empty or use a reasonable guess based on the header." }
        ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The full title of the paper" },
          authors: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of author names"
          },
          journal: { type: Type.STRING, description: "Journal or Conference name" },
          abstract: { type: Type.STRING, description: "The full abstract text" },
          publishDate: { type: Type.STRING, description: "Publication year or date if available" }
        },
        required: ["title", "authors", "abstract"],
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as ExtractedMetadata;
};
