/**
 * exercise 1:
 * create a small agent that will always return back responses as bullet points
 */

export async function exercise1 (c) {
  const body = await c.req.json()
  let { message } = body


  return c.text('** replace this with the output from the LLM **')
}
