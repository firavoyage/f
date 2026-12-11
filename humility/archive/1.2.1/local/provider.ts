// a fake oai compatible streaming provider.

import { createServer } from 'node:http'

export function create_provider({ content = 'hello' } = {}) {
  let server = createServer((request, response) => {
    let body = ''
    request.on('data', (chunk) => (body += chunk))
    request.on('end', () => {
      response.writeHead(200, {
        'content-type': 'text/event-stream',
        'cache-control': 'no-cache',
        connection: 'keep-alive',
      })

      let first = {
        choices: [{ delta: { content } }],
      }
      let last = {
        choices: [{ delta: {}, finish_reason: 'stop' }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }

      response.write(`data: ${JSON.stringify(first)}\n\n`)
      response.write(`data: ${JSON.stringify(last)}\n\n`)
      response.write('data: [DONE]\n\n')
      response.end()
    })
  })

  return new Promise<{ url: string; close: () => void }>((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      let address = server.address()
      let port = typeof address == 'object' && address ? address.port : 0
      resolve({
        url: `http://127.0.0.1:${port}`,
        close: () => server.close(),
      })
    })
  })
}
