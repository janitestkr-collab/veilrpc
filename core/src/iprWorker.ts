import dc from 'node:diagnostics_channel'
import type { Socket } from 'node:net'
import { parentPort, workerData } from 'node:worker_threads'
import { directory, type Phase } from './leakGuard.js'
import {
  classifyHardenedSocket,
  emptySocketCounts,
  type FailureStage,
  type WorkerIpcMessage,
} from './attemptEvidence.js'
import { pinnedRequest, type IprJob } from './iprTunnel.js'

if (!parentPort) throw Error('IPR worker requires an isolated thread')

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
})

let guardBlocks = 0
let reply: { status: number; body: string } | null = null
let errorMessage: string | undefined
let errorCode: FailureStage | undefined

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
  reply = await pinnedRequest(job, undefined, {
    onAttemptMeasured(info) {
      phase = 'app'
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
    workerCleanExit: true,
  })
}

post({
  type: 'reply',
  attemptId,
  reply,
  errorCode,
  errorMessage,
})
