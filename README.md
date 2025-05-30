# ai-agent-example

Provides several examples on how to leverage an AI API (Gemini) to programmatically
retrieve responses to natural language queries.

The structure of this App is a basic RESTful server (in Hono) that calls various resource
endpoints.  Those resource endpoints refer to the Gemini API or DuckDB (the vector DB choice
for this project)

## Endpoints


| Endpoint              |                                            Method                                             | Description                                                                                                                                                                                                                                                              |
|:----------------------|:---------------------------------------------------------------------------------------------:|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| /question             |                                             POST                                              | a simple AI that answers a question being asked and nothing more<p>Example:<br />curl -X POST http://localhost:3000/chat -d '{"message": "what is the capital of italy?"}'                                                                                                                                                                                        |
| /chat                 |                                             POST                                              | builds upon the /question endpoint by adding the ability to maintain the chat history for context<p>Example:<br />curl -X POST http://localhost:3000/chat -d '{"message": "what is the capital of italy?"}'                                                              |
| /es-agent             |                                             POST                                              | a small AI agent that converts natural language query descriptions into an ElasticSearch client<p>Example:<br />curl -X POST http://localhost:3000/es-agent -d '{"message": "find all users that have canceled in the last 7 days"}'                                     |
| /exercise1            |                                             POST                                              | exercise to get a feel for using basic AI capabilities                                                                                                                                                                                                                   |
| /exercise2            |                                             POST                                              | exercise to get a feel for using AI along with maintaining contextual chat history                                                                                                                                                                                       |
| /load-embeddings |                                             POST                                              | load document contents into a Vector DB<p>Example:<br />curl -X POST http://localhost:3000/load-embeddings -d '{"url":"https://en.wikipedia.org/wiki/Natural_language_processing"}'                                                                                      
| /vector-search   | POST | leverage search results from a Vector DB query to give more direct answers to questions<p>Example:<br />curl -X POST http://localhost:3000/vector-search -d '{"message":"what is the name of the experiment from the 1950s that involved fully automatic translation?"}' |


## Vector Search

To test Vector Searching capabilities, I included 2 endpoints:

- POST /load-embeddings
- POST /vector-search

To perform a vector search, first load embeddings with a URL to an interesting document ("https://en.wikipedia.org/wiki/Natural_language_processing" is a good example!).  Then, you can perform the search using /vector-search
