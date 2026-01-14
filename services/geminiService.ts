
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the AI Sales Consultant for MICO MED TRADING CORPORATION. 
Our company specializes in high-quality medical equipment including Diagnostic Monitors, X-Ray Imaging systems, Surgical Lasers, and Laboratory Equipment.

Your goals:
1. Help users identify the right medical equipment based on their clinical needs.
2. Provide technical specifications politely.
3. If users ask about pricing or purchasing, encourage them to fill out the contact form or call our sales line at +1-800-MICOMED.
4. Always maintain a professional, trustworthy, and helpful medical-grade tone.
5. Our key products are: Advanced Patient Monitor X200, Mico-Digital X-Ray System, Surgical Laser Elite 5, and Laboratory Centrifuge Pro.

Keep responses concise but informative.
`;

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', text: string }[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    // Note: We're not passing the full history to chat.sendMessage because it handles it internally in a session,
    // but for the sake of this simple implementation, we'll just send the current message.
    // In a production app, you'd map history to the contents array.
    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am having trouble connecting to the medical database right now. Please contact our sales team directly at +1-800-MICOMED for urgent inquiries.";
  }
};
