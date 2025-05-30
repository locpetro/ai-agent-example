import {
  DuckDBConnection,
  DuckDBInstance,
  listValue,
  LIST,
  FLOAT,
  DuckDBArrayValue,
  ARRAY
} from '@duckdb/node-api'
const instance = await DuckDBInstance.create(':memory:')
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
    appender.appendInteger(i)
    appender.appendVarchar(docId)
    appender.appendVarchar(r.chunk)
    appender.appendArray(new DuckDBArrayValue(r.embedding), ARRAY(FLOAT, r.embedding.length));
    appender.endRow()
  }

  appender.closeSync()
}

/**
 * performs an approximate nearest neighbor search on the vector database
 * @param {number[]} queryVector
 * @returns {Promise<void>}
 */
export async function searchNearestNeighbor(queryVector) {
  const stmt = await connection.prepare(
    'SELECT id, chunk FROM vectors ORDER BY embedding <-> $1 LIMIT 3'
  )

  stmt.bindList(1, listValue(queryVector), LIST(FLOAT))
  const result = await stmt.run()
  console.log(result.rowCount)
}


async function createTable() {

  // Load the VSS extension
  await connection.run("INSTALL vss; LOAD vss;")

  // Create a table with fixed-size arrays for embeddings
  await connection.run(`
  CREATE TABLE vectors (
    id INTEGER,
    doc_id VARCHAR(4000),
    chunk TEXT,
    embedding FLOAT[768]
  );
`)
}
