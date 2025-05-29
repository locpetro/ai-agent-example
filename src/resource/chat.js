import crypto from 'crypto'
import { chatWithGemini } from '../gemini/gemini-chat-client.js'

export async function chat (c) {
  const body = await c.req.json()
  let { sessionId, message } = body

  if (!message) {
    return c.json({ error: 'Please provide a question' }, 400)
  }
  if (!sessionId) {
    sessionId = crypto.randomUUID()
  }

  try {
    const reply = await chatWithGemini(sessionId, message)
    const response = { reply, sessionId }

    return c.text(JSON.stringify(response, null, 2))
  } catch (error) {
    return c.json({ error: `Error processing request: ${error.message}` }, 500)
  }
}
