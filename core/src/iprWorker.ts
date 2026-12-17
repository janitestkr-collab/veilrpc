import dc from 'node:diagnostics_channel'
import type { Socket } from 'node:net'
import { parentPort, threadId, workerData } from 'node:worker_threads'
import { decodeFunctionData, encodeFunctionResult, erc20Abi, numberToHex } from 'viem'
import { directory, type Phase } from './leakGuard.js'
import { exampleOwner, pancake, tokens } from './bnbFlows.js'
import {
  classifyHardenedSocket,
  emptySocketCounts,
  type FailureStage,
  type WorkerIpcMessage,
} from './attemptEvidence.js'
import { pinnedRequest, type IprJob } from './iprTunnel.js'
import type { Network } from './nymTransport.js'
import type { RpcRead } from './rpcRequest.js'

if (!parentPort) throw Error('IPR worker requires an isolated thread')

function respondOfflineScripted(network: Network, { method, params }: RpcRead): unknown {
  switch (method) {
    case 'eth_chainId':
      return numberToHex(network === 'bsc' ? 56 : 204)
    case 'eth_blockNumber':
      return '0x66'
    case 'eth_getBalance':
      return '0x2a'
    case 'eth_getCode':
      return '0x6040'
    case 'eth_getStorageAt':
      return numberToHex(0n, { size: 32 })
    case 'eth_getLogs':
      return []
    case 'eth_estimateGas':
      return '0x8000'
    case 'eth_call': {
      const [{ to, data }] = params as [{ to: string; data: `0x${string}` }]
      if (Object.values<string>(tokens).includes(to)) {
        return encodeFunctionResult({ abi: erc20Abi, functionName: 'balanceOf', result: 8n })
      }
      const { functionName } = decodeFunctionData({ abi: pancake, data })
      const reserve = 10n ** 21n
      if (functionName === 'getPair') {
        return encodeFunctionResult({ abi: pancake, functionName, result: exampleOwner })
      }
      if (functionName === 'getReserves') {
        return encodeFunctionResult({ abi: pancake, functionName, result: [reserve, reserve, 42] })
      }
      const amount = 10n ** 16n
      const adjusted = amount * 9975n
      const output = (adjusted * reserve) / (reserve * 10000n + adjusted)
      return encodeFunctionResult({ abi: pancake, functionName, result: [amount, output] })
    }
    default:
      throw Error('Unexpected read ' + method)
  }
}

const job = workerData as IprJob
const attemptId = job.attemptId ?? 'worker-attempt-1'
const routeAlias = job.routeAlias ?? 'ipr-worker'
const start = performance.now()
const allowedDirectories = new Set<string>([directory])
const allowedEntryGateways = new Set<string>(job.allowedEntryGateways ?? [])
const socketCounts = emptySocketCounts()
let phase: Phase = 'setup'

const post = (msg: WorkerIpcMessage) => parentPort!.postMessage(msg)

const observeSocket = (event: unknown) => {
  const { socket } = event as { socket: Socket }
  const opened = phase
  let host = ''
  socket.once('lookup', (_err, _address, _family, name) => {
    host = name
  })
  socket.once('connectionAttempt', (ip, port) => {
    host ||= ip
    const kind = classifyHardenedSocket(
      host,
      port,
      opened,
      allowedDirectories,
      allowedEntryGateways,
    )
    socketCounts[kind] = (socketCounts[kind] ?? 0) + 1
    post({
      type: 'socketClass',
      attemptId,
      tsRelMs: performance.now() - start,
      phase: opened,
      port,
      kind,
    })
  })
}

// Subscribe BEFORE any SDK setup or LeakGuard activity so setup sockets are observed.
dc.subscribe('net.client.socket', observeSocket)

post({
  type: 'start',
  attemptId,
  tsRelMs: performance.now() - start,
  routeAlias,
  network: job.network,
  workerThreadId: threadId,
})

async function runWorker() {
  let guardBlocks = 0
  let reply: { status: number; body: string } | null = null
  let errorMessage: string | undefined
  let errorCode: FailureStage | undefined

  const offlineSdk =
    job.testBehavior === 'offline-scripted'
      ? {
          async setupMixTunnel() {},
          async getTunnelState() {
            return { state: 'ready' as const }
          },
          async mixFetch(_url: unknown, init?: RequestInit) {
            const decoded = JSON.parse(String(init?.body ?? ''))
            const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
            const replies = batch.map((call) => ({
              id: call.id,
              jsonrpc: '2.0',
              result: respondOfflineScripted(job.network, call),
            }))
            const responseBody = JSON.stringify(
              Array.isArray(decoded) ? replies.reverse() : replies[0],
            )
            return new Response(responseBody, { status: 200 })
          },
        }
      : job.testBehavior === 'hang-after-send'
        ? {
            async setupMixTunnel() {},
            async getTunnelState() {
              return { state: 'ready' as const }
            },
            async mixFetch() {
              return new Promise<Response>(() => {})
            },
          }
        : undefined

  try {
    if (job.testBehavior === 'forbidden-socket') {
      socketCounts.bypass += 1
      post({
        type: 'socketClass',
        attemptId,
        tsRelMs: performance.now() - start,
        phase: 'app',
        port: 443,
        kind: 'bypass',
      })
    }
    reply = await pinnedRequest(job, offlineSdk, {
      onBeforeSend(info) {
        // Transition to app phase and report pre-send body measurement BEFORE mixFetch runs
        // so forced termination mid-send never loses sent status or body-byte metrics.
        phase = 'app'
        post({
          type: 'send',
          attemptId,
          tsRelMs: performance.now() - start,
          setupRelMs: info.setupRelMs,
          sendRelMs: info.sendRelMs,
          compactBytes: info.bodyMeasurement.compactBytes,
          expectedBucket: info.bodyMeasurement.expectedBucket,
          bodyBytes: info.bodyMeasurement.actualBytes,
          paddingValid: info.bodyMeasurement.paddingValid,
        })
      },
      onAttemptMeasured(info) {
        post({
          type: 'attempt',
          attemptId,
          tsRelMs: performance.now() - start,
          sent: info.sent,
          compactBytes: info.bodyMeasurement?.compactBytes ?? null,
          expectedBucket: info.bodyMeasurement?.expectedBucket ?? null,
          bodyBytes: info.bodyMeasurement?.actualBytes ?? null,
          paddingValid: info.bodyMeasurement?.paddingValid ?? null,
          responseBytes: info.responseBytes,
          httpStatus: info.httpStatus,
          setupRelMs: info.setupRelMs,
          sendRelMs: info.sendRelMs,
          completeRelMs: info.completeRelMs,
          failureStage: info.failureStage,
        })
      },
      onGuardFinish(blocks) {
        guardBlocks = blocks
      },
    })
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : String(err)
    errorCode = errorMessage.includes('Unknown chain') ? 'setup' : 'send'
  } finally {
    dc.unsubscribe('net.client.socket', observeSocket)
  }

  if (job.testBehavior !== 'missing-final') {
    post({
      type: 'final',
      attemptId,
      tsRelMs: performance.now() - start,
      guardBlocks,
      socketCounts,
    })
  }

  post({
    type: 'reply',
    attemptId,
    reply,
    errorCode,
    errorMessage,
  })

  parentPort!.close()
}

void runWorker()
