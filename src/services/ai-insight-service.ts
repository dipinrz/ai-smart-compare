import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "api-key");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const aiInsightService = async (products: any[]) => {
  try {
    const prompt = `
You are an AI Product Analyst. Compare these products based on:

- Performance
- Value for Money
- Strengths & Weaknesses
- Ideal Use Case

Return your response in **pure JSON** (no markdown, no explanations).

Products:
${JSON.stringify(products, null, 2)}

JSON structure:
{
  "summary": "Overall analysis summary",
  "best_choice": "Name or identifier of the best product",
  "key_points": ["Insight 1", "Insight 2", "Insight 3"]
}
    `;

    console.log("\n🧠 ====== Gemini AI Prompt ======");
    console.log(prompt);
    console.log("=================================\n");

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();

    console.log("✨ ====== Raw Gemini Response ======");
    console.log(text);
    console.log("===================================\n");

    // 🧹 Sanitize response (remove ```json, ``` etc.)
    text = text.replace(/```json|```/g, "").trim();

    // ✅ Try parsing JSON safely
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (parseError) {
      console.error("⚠️ JSON parse failed. Showing raw text for debugging:");
      console.log(text);
      throw new Error("Invalid JSON format from Gemini AI.");
    }

    console.log("✅ ====== Parsed AI Insight ======");
    console.dir(parsed, { depth: null, colors: true });
    console.log("=================================\n");

    return parsed;
  } catch (error: any) {
    console.error("❌ Gemini AI Error:", error.message);
    throw new Error(error.message);
  }
};
