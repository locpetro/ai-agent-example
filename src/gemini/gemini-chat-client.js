import { model } from './gemini-config.js'

// keeps
// in production, this context would be maintained in redis
const sessionContext = {}

export async function chatWithGemini(sessionId, message, systemInstruction='') {
  if (!sessionContext[sessionId]) {
    sessionContext[sessionId] = []
  }

  const startChatParams = { history: sessionContext[sessionId] }
  if (systemInstruction) {
    startChatParams.systemInstruction = { role: 'system', parts: [{ text: systemInstruction }] }
  }

  const chat = model.startChat(startChatParams)

  const result = await chat.sendMessage(message)
  const reply = result.response.text().trim()

  // Save updated history
  // sessionContext[sessionId] = await chat.getHistory(); does the same thing as what is being pushed below but why is it async?  sounds heavy to me!
  sessionContext[sessionId].push(
    { role: 'user', parts: [ { text: message }] },
    { role: 'model', parts: [ { text: reply }] }
  )

  return reply
}
