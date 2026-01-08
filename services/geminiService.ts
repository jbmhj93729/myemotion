import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

export const analyzeEmotionEntry = async (emotions: string[], context: string): Promise<string> => {
  if (!apiKey) {
    console.error("API Key not found");
    return "API 키를 찾을 수 없습니다. 분석을 진행할 수 없습니다.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      사용자가 현재 느끼는 감정 키워드: [${emotions.join(', ')}]
      사용자가 입력한 상황/맥락: "${context}"

      당신은 따뜻하고 통찰력 있는 심리 상담사입니다. 
      위의 정보를 바탕으로 다음 세 가지를 포함하여 300자 내외로 짧고 부드럽게 답변해주세요:
      1. 사용자의 감정에 대한 공감과 인정.
      2. 이 감정이 들 수밖에 없었던 상황에 대한 이해.
      3. 마음을 다스리거나 긍정적으로 전환할 수 있는 작고 구체적인 조언 하나.

      말투는 부드러운 '해요체'를 사용하고, 진심 어린 위로를 전해주세요.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "분석 결과를 불러오지 못했습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "잠시 연결 상태가 좋지 않아 마음을 읽어드리기 어렵네요. 잠시 후 다시 시도해주세요.";
  }
};