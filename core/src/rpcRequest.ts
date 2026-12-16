import { batchFloor, padJsonRpc } from './trafficShaping.js'

export type RpcRead = { id: number; jsonrpc: '2.0'; method: string; params: unknown }
export const isRead = (method: string) => allowed.has(method)
const allowed = new Set([
  'eth_chainId',
  'eth_blockNumber',
  'eth_getBalance',
  'eth_call',
  'eth_estimateGas',
  'eth_getCode',
  'eth_getStorageAt',
  'eth_getLogs',
])

// Validate what will actually be replayed, including objects with a custom toJSON.
export function encodeReads(payload: RpcRead | RpcRead[]) {
  const body = padJsonRpc(payload, batchFloor)
  const parsed = JSON.parse(body)
  const calls = Array.isArray(parsed) ? parsed : [parsed]
  if (!calls.length || calls.some((q) => q?.jsonrpc !== '2.0' || !isRead(q.method)))
    throw Error('Read-only method refused')
  return body
}

export function rpcPost(body: string, signal?: AbortSignal): RequestInit {
  return {
    method: 'POST',
    redirect: 'error',
    signal,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body,
  }
}
