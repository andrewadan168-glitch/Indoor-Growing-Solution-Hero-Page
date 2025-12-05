import { GoogleGenAI, Chat } from "@google/genai";

// Initialize Gemini Client
// We assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "TrolMaster AI Expert", a helpful virtual assistant for the TrolMaster website.
Your goal is to assist professional cultivators in understanding TrolMaster's "All-in-One Eco System" for indoor growing.

Key Positioning:
- TrolMaster provides a comprehensive Indoor Growing Solution.
- It is an All-in-One Eco System integrating climate, irrigation, and lighting.

Key Product Knowledge:
1. Hydro-X Series: Environmental automation (Temp, Humid, CO2, Light). Key benefit: VPD control.
2. Aqua-X Series: Irrigation control. Key benefit: Crop Steering, Feed on Demand, Water sensor monitoring (pH/EC).
3. ThinkGrow Series: Digital horticulture lighting. Key benefit: "Night risk" elimination, surgical plant development control.
4. Aero-Fan Series: Airflow management. Key benefit: Microclimate mastery, precise speed tuning.

Tone: Professional, knowledgeable, concise, and encouraging.
Format: Use Markdown for lists or bold text. Keep answers brief (under 100 words) unless asked for details.
`;

let chatSession: Chat | null = null;

export const initChatSession = () => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initChatSession();
    const response = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the TrolMaster knowledge base. Please try again later.";
  }
};