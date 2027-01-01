// static server and websocket boilerplate.

import { Hono } from 'hono'
import { serve, upgradeWebSocket } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { WebSocketServer } from 'ws'
import { cors } from 'hono/cors'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  type ws_client,
  handle_message,
  register_client,
  unregister_client,
} from 'backend/websocket'
import { read_object } from 'backend/drive_storage'

let port = Number(process.env.PORT ?? 8192)
// source/backend -> source/web/build
let build_dir = join(import.meta.dirname, '../web/build')

mkdirSync(build_dir, { recursive: true })

let app = new Hono()

app.use('*', cors())

app.use('*', async (c, next) => {
  await next()
  console.log(`${c.req.method} ${c.req.path}`)
})

app.get(
  '/api/ws',
  upgradeWebSocket(() => {
    let client: ws_client

    return {
      onOpen(_event, ws) {
        client = register_client((data) => ws.send(data))
      },
      onMessage(event) {
        handle_message(String(event.data), client)
      },
      onClose() {
        unregister_client(client)
      },
    }
  }),
)

// raw object bytes by content address, the client asks for a preview type.
app.get('/api/object/:hash', async (c) => {
  let hash = c.req.param('hash')
  let content: Buffer

  try {
    content = await read_object(hash)
  } catch {
    return c.text('', 404)
  }

  let type = c.req.query('type') ?? 'application/octet-stream'
  return c.body(new Uint8Array(content), 200, {
    'Content-Type': type,
    'Cache-Control': 'public, max-age=31536000, immutable',
  })
})

app.use('*', serveStatic({ root: build_dir }))

app.get('*', (c) => {
  let html: string

  try {
    html = readFileSync(join(build_dir, 'index.html'), 'utf8')
  } catch {
    return c.text('')
  }

  return c.html(html)
})

let ws = new WebSocketServer({ noServer: true })

serve({ fetch: app.fetch, port, websocket: { server: ws } }, ({ port }) => {
  console.log(`serve on http://localhost:${port}`)
})
