import { genAI } from './gemini-config.js'

const model = genAI.getGenerativeModel({ model: "embedding-001" })

/**
 * generate an embedding based on the text passed in
 * @param {string} text
 * @returns {Promise<number[]>}
 */
export async function embedText(text) {
  const result = await model.embedContent({ content: { parts: [{ text }] } })
  return result.embedding.values;
}
