import crypto from 'crypto'
import { chatWithGemini } from '../gemini/gemini-chat-client.js'

const schemas = `
You are an assistant that translates user requests into Elasticsearch queries.

Here are the available indices and their fields:

### Index: sites
- id (keyword)
- name (text)
- ownerId (keyword)
- description (text)
- created_at (date)
- status.trackingCodeDetected (boolean, nullable)
- status.tracking (boolean, nullable)

### Index: users
- id (keyword)
- email (text)
- planId (text)
- endpointKey (text)
- retention.eventDays (number)
- retention.recordingDataDays (number)
- createdAt (date)
- createdBy (text)
- updatedAt (date, nullable)
- status.tracking (boolean)
- status.hadFirstLogin (boolean)
- billing.system (text)
- billing.billDay (number)
- billing.trialEndsAt (date, nullable)
- billing.subscriptionExpiresAt (date, nullable)
- billing.autoUpgrade (boolean, nullable)
- billing.firstTransactionAt (date, nullable)

the users attribute "billing.subscriptionExpiresAt" will tell the date when the account expires

sites.ownerId is a one to many relationship to users.id

Respond ONLY with a valid Elasticsearch JSON query.
Do NOT include explanation or text before or after.
Return the raw query object.
`

export async function esAgent (c) {
  const body = await c.req.json();
  let { sessionId, message } = body;

  if (!message) {
    return c.json({ error: 'Please provide a question' }, 400)
  }
  if (!sessionId) {
    sessionId = crypto.randomUUID()
  }

  try {
    let reply = await chatWithGemini(sessionId, message, schemas)
    if (reply.startsWith('```json\n') && reply.endsWith('```')) {
      const esQuery = JSON.parse(reply.substring(8, reply.length - 3))

      const response = {
        sessionId,
        esQuery
      }

      return c.text(JSON.stringify(response, null, 2))
    } else {
      return c.json({ error: `Could not build query: ${reply}` }, 400)
    }
  } catch (error) {
    return c.json({ error: `Error processing request: ${error.message}` }, 500)
  }
}
