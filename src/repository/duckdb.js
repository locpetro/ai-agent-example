import {
  DuckDBConnection,
  DuckDBInstance,
  listValue,
  LIST,
  FLOAT,
  DuckDBArrayValue,
  ARRAY
} from '@duckdb/node-api'

// uncomment if you want duckdb to be in memory only.  data gets purged on every restart of the app
// const instance = await DuckDBInstance.create(':memory:')
const instance = await DuckDBInstance.create('vectordb.duckdb')
const connection = await DuckDBConnection.create(instance)

await createTable()

/**
 * inserts embeddings into the DB
 * @param {string} docId
 * @param {{chunk: string, embedding: number[]}[]} records
 * @returns {Promise<void>}
 */
export async function storeEmbeddings(docId, records) {
  const appender = await connection.createAppender('vectors')
  for (let i = 0; i < records.length; i++) {
    const r = records[i]
    appender.appendInteger(i) // id
    appender.appendVarchar(docId) // docId
    appender.appendVarchar(r.chunk) // chunk
    appender.appendArray(new DuckDBArrayValue(r.embedding), ARRAY(FLOAT, r.embedding.length)) // embedding
    appender.endRow()
  }

  appender.closeSync()
}

/**
 * performs an approximate nearest neighbor search on the vector database
 * @param {number[]} queryVector
 * @returns {Promise<Record<string, *>[]>}
 */
export async function searchNearestNeighbor(queryVector) {
  const stmt = await connection.prepare(
    'SELECT id, chunk FROM vectors ORDER BY embedding <-> $1, id LIMIT 3'
  )

  stmt.bindList(1, listValue(queryVector), LIST(FLOAT))
  const result = await stmt.run()

  return result.getRowObjects()
}


async function createTable() {

  // Load the VSS extension
  await connection.run("INSTALL vss; LOAD vss;")

  // Create a table with fixed-size arrays for embeddings
  await connection.run(`
  CREATE TABLE IF NOT EXISTS vectors (
    id INTEGER,
    doc_id VARCHAR(4000),
    chunk TEXT,
    embedding FLOAT[768]
  );
`)
}
