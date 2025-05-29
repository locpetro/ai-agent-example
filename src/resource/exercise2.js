/**
 * exercise 2:
 * create an elasticsearch agent that understands the events and visitors table
 * and see if you can prompt your way to a progressively more complex query.
 *
 * i.e.
 *  Prompt 1: get all events with the name "Element Clicked"
 *  Prompt 2: now limit those events by those in the last month
 *  Prompt 3: how about if we also get event for the site "abc123"
 *  Prompt 4: forget all previous requests.  only get for site "123def"
 *
 * events table attributes:
 * id (keyword)
 * name (text)
 * createdAt (date)
 * visitorId (text)
 * siteId (keyword)
 * sessionId (keyword)
 * userId (keyword)
 * pageId (keyword)
 * meta_object.rx (long)
 * meta_object.ry (long)
 * meta_object.x (long)
 * meta_object.y (long)
 * meta_object.ip (text)
 * meta_object.path (text)
 *
 * visitors table attributes:
 * id (keyword)
 * createdAt (date)
 * siteId (keyword)
 * userId (keyword)
 * visits (long)
 * device.browserName (text)
 * device.deviceType (text)
 * device.osName (text)
 *
 */

export async function exercise2 (c) {
  const body = await c.req.json()
  let { sessionId, message } = body


  return c.text('** replace this with the output from the LLM **')
}
