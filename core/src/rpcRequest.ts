import { batchFloor, padJsonRpc } from './trafficShaping.js'

export type RpcRead = { id: number; jsonrpc: '2.0'; method: string; params: unknown }

export const ALLOWED_READ_METHODS = [
  'eth_chainId',
  'eth_blockNumber',
  'eth_getBalance',
  'eth_call',
  'eth_estimateGas',
  'eth_getCode',
  'eth_getStorageAt',
  'eth_getLogs',
] as const

export type AllowedReadMethod = (typeof ALLOWED_READ_METHODS)[number]

const allowed = new Set<string>(ALLOWED_READ_METHODS)

export const isRead = (method: string): method is AllowedReadMethod => allowed.has(method)

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/
const HEX_QTY_OR_TAG_RE = /^(latest|earliest|pending|safe|finalized|0x[0-9a-fA-F]+)$/
const HEX_DATA_RE = /^0x[0-9a-fA-F]*$/

const isObjectRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isBlockRef = (value: unknown): boolean =>
  typeof value === 'string' && HEX_QTY_OR_TAG_RE.test(value)

/**
 * Validate method-specific read parameters BEFORE queueing or network serialization.
 */
export function validateReadParams(method: string, params: unknown): void {
  if (!isRead(method)) {
    throw new Error('Read-only method refused')
  }
  const list = params === undefined ? [] : params
  if (!Array.isArray(list)) {
    throw new TypeError(`Invalid JSON-RPC params for ${method}: expected array`)
  }
  switch (method) {
    case 'eth_chainId':
    case 'eth_blockNumber': {
      if (list.length !== 0) {
        throw new TypeError(`${method} expects zero parameters`)
      }
      return
    }
    case 'eth_getBalance':
    case 'eth_getCode': {
      if (list.length < 1 || list.length > 2) {
        throw new TypeError(`${method} expects [address, blockTag?]`)
      }
      if (typeof list[0] !== 'string' || !ADDRESS_RE.test(list[0])) {
        throw new TypeError(`${method} expects a valid 20-byte hex address`)
      }
      if (list.length === 2 && !isBlockRef(list[1])) {
        throw new TypeError(`${method} expects a valid block tag or hex block number`)
      }
      return
    }
    case 'eth_getStorageAt': {
      if (list.length < 2 || list.length > 3) {
        throw new TypeError('eth_getStorageAt expects [address, position, blockTag?]')
      }
      if (typeof list[0] !== 'string' || !ADDRESS_RE.test(list[0])) {
        throw new TypeError('eth_getStorageAt expects a valid 20-byte hex address')
      }
      if (typeof list[1] !== 'string' || !HEX_DATA_RE.test(list[1]) || list[1].length < 3) {
        throw new TypeError('eth_getStorageAt expects a hex storage slot')
      }
      if (list.length === 3 && !isBlockRef(list[2])) {
        throw new TypeError('eth_getStorageAt expects a valid block tag or hex block number')
      }
      return
    }
    case 'eth_call':
    case 'eth_estimateGas': {
      if (list.length < 1 || list.length > 2) {
        throw new TypeError(`${method} expects [callObject, blockTag?]`)
      }
      if (!isObjectRecord(list[0])) {
        throw new TypeError(`${method} expects a call object`)
      }
      if (list.length === 2 && !isBlockRef(list[1])) {
        throw new TypeError(`${method} expects a valid block tag or hex block number`)
      }
      return
    }
    case 'eth_getLogs': {
      if (list.length !== 1 || !isObjectRecord(list[0])) {
        throw new TypeError('eth_getLogs expects [filterObject]')
      }
      return
    }
  }
}

// Validate what will actually be replayed, including objects with a custom toJSON,
// and re-verify method, ID, and ordering after serialization.
export function encodeReads(payload: RpcRead | RpcRead[]) {
  const inputCalls = Array.isArray(payload) ? payload : [payload]
  if (!inputCalls.length) throw Error('Read-only method refused')
  const body = padJsonRpc(payload, batchFloor)
  const parsed = JSON.parse(body)
  const calls = Array.isArray(parsed) ? parsed : [parsed]
  if (!calls.length || calls.length !== inputCalls.length) throw Error('Read-only method refused')
  for (let i = 0; i < calls.length; i++) {
    const q = calls[i]
    const expected = inputCalls[i]
    if (
      !isObjectRecord(q) ||
      q.jsonrpc !== '2.0' ||
      typeof q.method !== 'string' ||
      !isRead(q.method) ||
      q.method !== expected.method ||
      q.id !== expected.id
    ) {
      throw Error('Read-only method refused')
    }
  }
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
