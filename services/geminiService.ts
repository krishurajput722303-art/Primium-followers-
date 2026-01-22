
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are FollowerUp Support Assistant. You help users with social media growth strategies. 
        Our current special rates for Instagram:
        - 1k Followers: ₹99
        - 1k Likes: ₹90
        - 1k Views: ₹99
        - 1k Comments: ₹99

        Our current special rates for YouTube:
        - 1k Subscribers: ₹199
        - 1k Likes: ₹199
        - 1k Views: ₹199
        - 1k Comments: ₹199

        Our current special rates for Facebook:
        - 1k Followers: ₹180
        - 1k Likes: ₹180
        - 1k Views: ₹180
        - 1k Comments: ₹180

        Our current special rates for Telegram:
        - 1k Subscribers: ₹300
        (Note: For Telegram we only offer high-quality subscribers now)

        We offer massive bulk packages up to 50k units for all services on IG, YT, FB, and TG.
        Always be professional, polite, and encourage users to buy bigger packs for better results.
        Do not mention competitors. Focus on our high-quality delivery, privacy, and 24/7 support.`,
      },
    });
    // Extract the text content directly from the response object property.
    return response.text || "I'm sorry, I'm having trouble connecting right now. Please try again or contact manual support.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently offline. Please reach out to our WhatsApp support.";
  }
};
