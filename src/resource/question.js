import { askGemini } from '../gemini/gemini-basic-client.js'

export async function question (c) {
  const body = await c.req.json()
  const { message } = body

  if (!message) {
    return c.json({ error: 'Please provide a question' }, 400)
  }

  try {
    const reply = await askGemini(message)
    const response = { reply }

    return c.text(JSON.stringify(response, null, 2));
  } catch (error) {
    return c.json({ error: `Error processing request: ${error.message}` }, 500)
  }
}
