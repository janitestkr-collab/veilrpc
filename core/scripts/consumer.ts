import assert from 'node:assert/strict'
import {
  createPublicClient,
  custom,
  decodeFunctionData,
  encodeFunctionResult,
  erc20Abi,
  numberToHex,
} from 'viem'
import { bsc } from 'viem/chains'
import {
  contractSafetyAgent,
  createVeilReader,
  defiQuoteSimulation,
  exampleOwner,
  pancake,
  tokens,
  walletMetadataShield,
  type Network,
  type RpcRead,
} from 'veilrpc-core'

function createOfflineFixtureAdapter(network: Network) {
  return async (_url: string, init: RequestInit): Promise<Response> => {
    const decoded = JSON.parse(String(init.body))
    const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
    const replies = batch.map((call) => {
      let result: unknown
      switch (call.method) {
        case 'eth_chainId':
          result = numberToHex(network === 'bsc' ? 56 : 204)
          break
        case 'eth_blockNumber':
          result = '0x66'
          break
        case 'eth_getBalance':
          result = '0x2a'
          break
        case 'eth_getCode':
          result = '0x6040'
          break
        case 'eth_getStorageAt':
          result = numberToHex(0n, { size: 32 })
          break
        case 'eth_getLogs':
          result = []
          break
        case 'eth_estimateGas':
          result = '0x8000'
          break
        case 'eth_call': {
          const [{ to, data }] = call.params as [{ to: string; data: `0x${string}` }]
          if (Object.values<string>(tokens).includes(to)) {
            result = encodeFunctionResult({ abi: erc20Abi, functionName: 'balanceOf', result: 8n })
          } else {
            const { functionName } = decodeFunctionData({ abi: pancake, data })
            const reserve = 10n ** 21n
            if (functionName === 'getPair') {
              result = encodeFunctionResult({
                abi: pancake,
                functionName,
                result: exampleOwner,
              })
            } else if (functionName === 'getReserves') {
              result = encodeFunctionResult({
                abi: pancake,
                functionName,
                result: [reserve, reserve, 42],
              })
            } else {
              const amount = 10n ** 16n
              const adjusted = amount * 9975n
              const output = (adjusted * reserve) / (reserve * 10000n + adjusted)
              result = encodeFunctionResult({
                abi: pancake,
                functionName,
                result: [amount, output],
              })
            }
          }
          break
        }
        default:
          throw Error(`Unexpected method ${call.method}`)
      }
      return { id: call.id, jsonrpc: '2.0', result }
    })
    return new Response(JSON.stringify(Array.isArray(decoded) ? replies : replies[0]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export async function runOfflineConsumerDemo() {
  const bscReader = await createVeilReader({
    network: 'bsc',
    route: { mode: 'offline-auto', adapter: createOfflineFixtureAdapter('bsc') },
    jitter: { minMs: 0, maxMs: 0, rng: () => 0 },
  })
  const opReader = await createVeilReader({
    network: 'opbnb',
    route: { mode: 'offline-auto', adapter: createOfflineFixtureAdapter('opbnb') },
    jitter: { minMs: 0, maxMs: 0, rng: () => 0 },
  })

  try {
    // One-line drop-in migration for existing viem apps:
    // replace http(...) with custom(reader.provider, { retryCount: 0 })
    const dropInClient = createPublicClient({
      chain: bsc,
      cacheTime: 0,
      transport: custom(bscReader.provider, { retryCount: 0 }),
    })

    const rawBlockHex = await bscReader.provider.request({ method: 'eth_blockNumber', params: [] })
    const viemBlock = await dropInClient.getBlockNumber({ cacheTime: 0 })
    const builtInBlock = await bscReader.client.getBlockNumber({ cacheTime: 0 })
    assert.equal(BigInt(String(rawBlockHex)), viemBlock)
    assert.equal(viemBlock, builtInBlock)

    const clients = { bsc: dropInClient, opbnb: opReader.client }
    const wallet = await walletMetadataShield(clients)
    const quote = await defiQuoteSimulation(clients)
    const safety = await contractSafetyAgent(clients)

    assert.equal(wallet.assets.length, 4)
    assert.equal(quote.signed, false)
    assert.deepEqual(
      safety.map((s) => s.id),
      [56, 204],
    )

    return {
      mode: 'offline-auto',
      bscVerifiedChainId: bscReader.receipt.verifiedChainId,
      opbnbVerifiedChainId: opReader.receipt.verifiedChainId,
      blockNumber: viemBlock.toString(),
      flowsCompleted: 3,
      bscBatches: bscReader.receipt.trace.length,
      opbnbBatches: opReader.receipt.trace.length,
    }
  } finally {
    await bscReader.close()
    await opReader.close()
  }
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()!)

if (isMain) {
  if (process.argv.includes('--live')) {
    console.error('REFUSED: Live consumer mode requires explicit approval; default is offline fixture mode.')
    process.exit(2)
  }
  const summary = await runOfflineConsumerDemo()
  console.log(JSON.stringify(summary))
}
