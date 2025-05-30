import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import 'dotenv/config'

const app = new Hono()

// a simple AI that answers a question being asked and nothing more
app.post('/question', (await import('./src/resource/question.js')).question)

// builds upon the /question endpoint by adding the ability to maintain the chat history for context
app.post('/chat', (await import('./src/resource/chat.js')).chat)

// a small AI agent that converts natural language query descriptions into an ElasticSearch client
app.post('/es-agent', (await import('./src/resource/elasticsearch-agent.js')).esAgent)

// load document contents into a Vector DB
app.post('/load-embeddings', (await import('./src/resource/embedding-loader.js')).embeddingLoader)

// leverage search results from a Vector DB query to give more direct answers to questions
app.post('/vector-search', (await import('./src/resource/vector-search.js')).vectorSearch)

// exercise to get a feel for using basic AI capabilities
app.post('/exercise1', (await import('./src/resource/exercise1.js')).exercise1)

// exercise to get a feel for using AI along with maintaining contextual chat history
app.post('/exercise2', (await import('./src/resource/exercise2.js')).exercise2)

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('running on port :3000')
