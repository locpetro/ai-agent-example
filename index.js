import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import 'dotenv/config'

// import { embedText} from './src/gemini/gemini-embeded-client.js'
// const text = await embedText('this is my super cool embedded text')
// console.log(text)
// process.exit()

const app = new Hono()

app.post('/question', (await import('./src/resource/question.js')).question)

app.post('/chat', (await import('./src/resource/chat.js')).chat)

app.post('/es-agent', (await import('./src/resource/elasticsearch-agent.js')).esAgent)

app.post('/load-embeddings', (await import('./src/resource/embedding-loader.js')).embeddingLoader)

app.post('/exercise1', (await import('./src/resource/exercise1.js')).exercise1)

app.post('/exercise2', (await import('./src/resource/exercise2.js')).exercise2)

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('running on port :3000')
