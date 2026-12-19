export type Chain = 56 | 204 | 97
export const clients = ['viem', 'Foundry cast', 'ethers v6', 'Node fetch'] as const
export type Client = typeof clients[number]

export function loopback(port: string) {
  return /^[1-9]\d{0,4}$/.test(port) && Number(port) <= 65535 ? 'http://127.0.0.1:' + port : null
}

export function startCommand(port: string, chain: Chain) {
  if (!loopback(port) || (chain !== 56 && chain !== 204)) return ''
  return 'npm run serve-rpc -- ' + chain + ' ' + port
}

export function setup(client: Client, port: string, chain: Chain) {
  const url = loopback(port)
  if (!url) return ''
  const network = chain === 56 ? 'bsc' : chain === 204 ? 'opBNB' : 'bscTestnet'
  switch (client) {
    case 'Foundry cast':
      return `# Expect chain ID ${chain}. Stop on mismatch.
cast chain-id --rpc-url ${url}
cast block-number --rpc-url ${url}`
    case 'viem':
      return `import { createPublicClient, http } from 'viem'
import { ${network} } from 'viem/chains'

const client = createPublicClient({
  chain: ${network},
  transport: http('${url}', { retryCount: 0, timeout: 40000, fetchOptions: { redirect: 'error' } }),
})
if (await client.getChainId() !== ${chain}) throw Error('Wrong chain')
console.log(await client.getBlockNumber())`
    case 'ethers v6':
      return `import { JsonRpcProvider } from 'ethers'

const provider = new JsonRpcProvider(
  '${url}', ${chain}, { batchMaxCount: 1 }
)
try {
  await provider.getNetwork()
  console.log(await provider.getBlockNumber())
} finally {
  provider.destroy()
}`
    case 'Node fetch':
      return `async function read(method, id) {
  const res = await fetch('${url}', {
    method: 'POST', redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params: [] }),
    signal: AbortSignal.timeout(30000),
  })
  if (!res.ok) throw Error('HTTP ' + res.status)
  const msg = await res.json()
  if (msg.jsonrpc !== '2.0' || msg.id !== id || 'error' in msg ||
      typeof msg.result !== 'string' || !/^0x[0-9a-f]+$/i.test(msg.result))
    throw Error('Invalid RPC reply')
  return BigInt(msg.result)
}
if (await read('eth_chainId', 1) !== ${chain}n) throw Error('Wrong chain')
console.log(await read('eth_blockNumber', 2))`
  }
}

export async function probe(port: string, chain: Chain, signal: AbortSignal, send = fetch) {
  const url = loopback(port)
  if (!url) throw Error('Choose a port from 1 to 65535.')
  async function read(method: 'eth_chainId' | 'eth_blockNumber', id: number) {
    const res = await send(url!, {
      method: 'POST', redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer',
      cache: 'no-store', signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method, id, params: [] }),
    })
    if (!res.ok) throw Error(`Local proxy returned HTTP ${res.status}.`)
    const reply = await res.json().catch(() => null)
    if (reply?.jsonrpc !== '2.0' || reply.id !== id || 'error' in reply ||
        typeof reply.result !== 'string' || !/^0x(0|[1-9a-f][0-9a-f]{0,63})$/i.test(reply.result)) {
      throw Error(`Invalid ${method} reply. Check the local RPC service.`)
    }
    return BigInt(reply.result)
  }
  const actual = await read('eth_chainId', 1)
  if (actual !== BigInt(chain)) throw Error(`Wrong chain. Expected ${chain}, received ${actual}.`)
  return { chain, block: await read('eth_blockNumber', 2) }
}
