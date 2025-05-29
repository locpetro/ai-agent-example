import { model } from './gemini-config.js'

export async function askGemini(question) {
  const result = await model.generateContent(question);
  const response = await result.response;
  return response.text().trim();
}
