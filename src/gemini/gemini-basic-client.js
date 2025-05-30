import { model } from './gemini-config.js'

/**
 * ask a simple question to Gemini
 * @param {string} question
 * @returns {Promise<string>}
 */
export async function askGemini(question) {
  const result = await model.generateContent(question);
  const response = await result.response;
  return response.text().trim();
}
