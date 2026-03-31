import { GoogleGenerativeAI } from "@google/generative-ai";

export async function fetchMenuRecommendations(apiKey: string, category: string): Promise<string[]> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
  
  const prompt = `선택한 카테고리(${category})에서 인기 있는 대표 메뉴 3~5가지를 추천해줘. 부가 설명 없이 메뉴 이름만 쉼표로 구분해서(예: 짜장면, 짬뽕, 탕수육) 응답해.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    // Parse the commma separated text
    const menus = text.split(',').map(m => m.trim().replace(/\n/g, '')).filter(m => m.length > 0);
    
    if (menus.length === 0) {
      throw new Error("메뉴 목록이 비어있습니다.");
    }
    return menus;
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw new Error("메뉴 추천을 받아오는 중 오류가 발생했습니다. API 키나 할당량을 확인해주세요.");
  }
}
