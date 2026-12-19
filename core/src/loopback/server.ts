import { createServer } from 'node:http'
import { once } from 'node:events'
import type { Eip1193ReadProvider } from '../readProvider.js'
import { isRead, validateReadParams } from '../rpcRequest.js'

const host = '127.0.0.1'
const origins = new Set([
  'https://janitestkr-collab.github.io',
  ...[host, 'localhost'].flatMap((name) =>
    [5174, 4174].map((port) => 'http://' + name + ':' + port),
  ),
])

// Only allow address-free probes from the studio. CLI clients use all eight reads.
export async function listenLocal(provider: Eip1193ReadProvider, port: number) {
  const server = createServer({ requestTimeout: 15000 }, async (req, res) => {
    const { origin } = req.headers
    const finish = (status: number, data?: unknown) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(data))
    }
    if (
      req.headers.host !== host + ':' + req.socket.localPort ||
      req.url !== '/' ||
      (origin !== undefined && !origins.has(origin))
    )
      return finish(403)
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin)
      res.setHeader('Vary', 'Origin')
      if (req.method === 'OPTIONS') {
        res.setHeader('Access-Control-Allow-Methods', 'POST')
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
        res.setHeader('Access-Control-Allow-Private-Network', 'true')
        return finish(204)
      }
    }
    if (req.method !== 'POST') return finish(405)
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) return finish(415)
    let id: string | number | null = null
    const reject = (code: number, message: string) =>
      finish(200, { jsonrpc: '2.0', id, error: { code, message } })
    let call
    try {
      const chunks: Buffer[] = []
      let length = 0
      for await (const chunk of req) {
        length += chunk.length
        if (length > 65536) return finish(413)
        chunks.push(chunk)
      }
      call = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
      return reject(-32700, 'Invalid JSON')
    }
    if (
      call?.jsonrpc !== '2.0' ||
      typeof call.method !== 'string' ||
      !(typeof call.id === 'string' || Number.isSafeInteger(call.id))
    )
      return reject(-32600, 'Expected a single JSON-RPC request with an ID')
    id = call.id
    const { method, params } = call
    if (!isRead(method) || (origin && method !== 'eth_chainId' && method !== 'eth_blockNumber'))
      return reject(-32601, 'Method unavailable')
    try {
      validateReadParams(method, params)
    } catch {
      return reject(-32602, 'Invalid read parameters')
    }
    try {
      const result = await provider.request({ method, params })
      finish(200, { jsonrpc: '2.0', id, result })
    } catch {
      reject(-32000, 'Nym read failed. No direct retry.')
    }
  })
  server.maxConnections = 32
  server.listen(port, host)
  await once(server, 'listening')
  return server
}
