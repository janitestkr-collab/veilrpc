import { parentPort, workerData } from 'node:worker_threads'
import { pinnedRequest } from './iprTunnel.js'

if (!parentPort) throw Error('IPR worker requires an isolated thread')
parentPort.postMessage(await pinnedRequest(workerData))
