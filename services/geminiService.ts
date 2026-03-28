
import { GoogleGenAI, Type } from "@google/genai";
import { AppType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const processVoiceMeeting = async (audioBase64: string) => {
  const model = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: "audio/webm",
              data: audioBase64
            }
          },
          {
            text: `Extract meeting details from this audio for a high-end calendar application. 
            Return a JSON object with:
            - title: string (concise subject)
            - date: string (YYYY-MM-DD)
            - time: string (HH:mm)
            - summary: string (EXACTLY 2 to 3 lines of the VITAL CONTEXT from the meeting, focusing on the core purpose and key attendees mentioned)
            - transcription: string (full text)
            - appType: string (ZOOM, GOOGLE_MEET, PHONE, or GENERAL)
            - phoneNumber: string (if applicable)
            
            Current date for reference: ${new Date().toISOString().split('T')[0]}.
            If the audio mentions canceling a meeting, indicate the 'action' as 'CANCEL'.`
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          date: { type: Type.STRING },
          time: { type: Type.STRING },
          summary: { type: Type.STRING },
          transcription: { type: Type.STRING },
          appType: { type: Type.STRING },
          phoneNumber: { type: Type.STRING },
          action: { type: Type.STRING }
        },
        required: ["title", "date", "time", "summary", "transcription", "appType"]
      }
    }
  });

  return JSON.parse(response.text);
};
