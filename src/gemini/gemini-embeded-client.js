import { genAI } from './gemini-config.js'

const model = genAI.getGenerativeModel({ model: "embedding-001" })

export async function embedText(text) {
  const result = await model.embedContent({ content: { parts: [{ text }] } })
  return result.embedding.values;
}
