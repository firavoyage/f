// static server and websocket boilerplate.

import { Hono } from 'hono'
import { serve, upgradeWebSocket } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { WebSocketServer } from 'ws'
import { cors } from 'hono/cors'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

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
  upgradeWebSocket(() => ({
    onOpen() {},
    onMessage() {},
    onClose() {},
  })),
)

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
