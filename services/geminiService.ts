
import { GoogleGenAI } from "@google/genai";
import { GeminiResponse, VideoMetadata } from "../types";

// Initialize the Gemini client
// The API key is injected via the environment variable process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini with Google Search grounding to extract the real title and ID from a URL.
 * We use Search because a raw URL might not contain the title in the string itself,
 * and Gemini needs to "see" the page or search for it to get the actual metadata.
 */
export const fetchVideoMetadata = async (url: string): Promise<VideoMetadata> => {
  try {
    // We use gemini-2.5-flash for speed.
    const model = "gemini-2.5-flash";
    
    const prompt = `
      User provided YouTube URL: "${url}"
      
      TASK:
      1. Extract the YouTube Video ID from the provided URL.
      2. USE THE GOOGLE SEARCH TOOL to find the EXACT, ORIGINAL title of this specific video.
         - You MUST search for the video ID or the full URL to verify the title.
         - The title MUST match the actual video content found in the search results.
         - Do NOT generate a generic title (like "How to make a video"). 
         - Do NOT translate the title. Keep it in its original language (e.g., French, English, etc.).
      
      OUTPUT:
      Return ONLY a raw JSON object (no markdown, no backticks) with this structure:
      {
        "title": "The exact extracted title found via search",
        "videoId": "The extracted video ID"
      }
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        // We use Google Search to ensure we get the real title from the web
        tools: [{ googleSearch: {} }],
      },
    });

    const textResponse = response.text;
    
    if (!textResponse) {
      throw new Error("No response from Gemini.");
    }

    // Clean up the response to ensure we have valid JSON
    // Sometimes the model might wrap it in ```json ... ``` despite instructions.
    const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

    const data = JSON.parse(jsonString) as GeminiResponse;
    
    if (!data.videoId || !data.title) {
        throw new Error("Incomplete data received.");
    }

    // Construct the High Quality Thumbnail URL (480x360)
    // hqdefault.jpg is the standard 480x360 thumbnail
    const thumbnailUrl = `https://img.youtube.com/vi/${data.videoId}/hqdefault.jpg`;

    return {
        title: data.title,
        videoId: data.videoId,
        thumbnailUrl: thumbnailUrl
    };

  } catch (error) {
    console.error("Error fetching video metadata:", error);
    throw error;
  }
};
