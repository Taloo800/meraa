import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const suggestRecipe = async (ingredients: string[]): Promise<string> => {
  try {
    const ai = getClient();
    const prompt = `
      لديك قائمة المكونات التالية من سلة تسوق المستخدم:
      ${ingredients.join(", ")}.

      بصفتك طاهياً محترفاً، اقترح وصفة طعام واحدة مبتكرة ولذيذة يمكن تحضيرها باستخدام هذه المكونات (يمكنك افتراض وجود أساسيات المطبخ مثل الزيت والملح والبهارات).
      
      الرد يجب أن يكون باللغة العربية ومنسقاً بشكل جميل وقصير.
      ابدأ باسم الوصفة، ثم طريقة التحضير المختصرة.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "عذراً، لم أتمكن من اقتراح وصفة في الوقت الحالي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي.";
  }
};
