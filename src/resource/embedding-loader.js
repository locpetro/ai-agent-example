import {storeEmbeddings} from '../repository/duckdb.js'
import {embedText} from '../gemini/gemini-embeded-client.js'
import * as cheerio from 'cheerio'

export async function embeddingLoader (c) {
  const body = await c.req.json()
  let { url } = body

  const numChunks = await storeWebDocument(url)

  return c.json({
    status: 200,
    message: `stored ${numChunks} chunks for url ${url}`
  })
}

/**
 *
 * @param text
 * @param {number} chunkSize
 * @param {number} overlap
 * @returns { Promise<{chunk: string, embedding: number[] }[]> }
 */
async function chunkTextWithOverlap(text, chunkSize = 100, overlap = 20) {
  const words = text.split(/\s+/)
  const chunks = []
  const promises = []
  let counter = 0

  for (let i = 0; i < words.length; i += (chunkSize - overlap)) {
    const chunk = words.slice(i, i + chunkSize).join(" ")
    const count = counter++

    // asynchronously get embeddings but try and keep the chunks in order.  not sure if it makes
    // a difference, but I figure it was worth doing it (for no real reason other than 'it feels right')
    promises.push(embedText(chunk).then(embedding => {
      chunks[count] = { chunk, embedding }
    }))
  }

  await Promise.all(promises)

  return chunks
}

/**
 *
 * @param {string} url
 * @returns {Promise<number>}
 */
async function storeWebDocument(url) {
  const res = await fetch(url)
  const body = await res.text()
  const $ = cheerio.load(body)
  const text = $("body").text().replace(/\s+/g, " ").trim()

  const chunks = await chunkTextWithOverlap(text)
  await storeEmbeddings(url, chunks)

  return chunks.length
}

