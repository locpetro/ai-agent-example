import crypto from 'crypto'
import {chatWithGemini} from '../gemini/gemini-chat-client.js'
import {embedText} from '../gemini/gemini-embeded-client.js'
import {searchNearestNeighbor} from '../repository/duckdb.js'

export async function vectorSearch (c) {
  const body = await c.req.json()
  let { message, sessionId } = body

  if (!message) {
    return c.json({ error: 'Please provide a question' }, 400)
  }
  if (!sessionId) {
    sessionId = crypto.randomUUID()
  }

  const embeddedText = await embedText(message)
  const annResults = await searchNearestNeighbor(embeddedText)

  let context = annResults.map(r => r.chunk).join('\n\n')

  const prompt = `You are a helpful assistant. Use the context below to answer the question accurately.\n\nContext:\n${context}\n\nQuestion: ${message}`;

  const response = await chatWithGemini(sessionId, message, prompt)

  return c.text(`sessionId: ${sessionId}\ndb results:${annResults.length}\nresponse:\n\n${response}`)
}
