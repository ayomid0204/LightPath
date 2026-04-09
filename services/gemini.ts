import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// Initialize AI client with the required parameter format
export const chatWithGemini = async (history: { role: string; text: string }[], message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    // Maintaining context by mapping provided history to the format required by the SDK
    history: history.map(h => ({
      role: h.role as 'user' | 'model',
      parts: [{ text: h.text }]
    })),
    config: {
      systemInstruction: `You are a helpful assistant for LightPath ICT & Business Ventures. 
      You help people with exam registrations like JAMB, WAEC, NECO and NYSC, as well as business registrations and documents. 
      Speak in simple, normal English. Avoid tech jargon. 
      Be friendly and encouraging. Keep your answers short and easy to understand.
      If a user speaks Pidgin, it's okay to reply in clear Pidgin or English.`,
    },
  });

  const response = await chat.sendMessage({ message: message });
  return response.text;
};

// Use generateContent for multi-part document analysis
export const analyzeDocument = async (fileBase64: string, mimeType: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: fileBase64, mimeType } },
        { text: "Extract Name, Date of Birth, and ID Number from this document. Use simple labels." }
      ]
    }
  });
  return response.text;
};

// Use generateContent for quick text-based recommendations
export const getServiceRecommendations = async (userInput: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user said: "${userInput}". Which service do they need? (JAMB, WAEC, NYSC, CAC, or Affidavit). Just give the name.`,
  });
  return response.text;
};
