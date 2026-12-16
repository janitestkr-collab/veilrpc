import {
  decodeEventLog,
  encodeFunctionData,
  erc20Abi,
  hashTypedData,
  isAddress,
  keccak256,
  maxUint256,
  numberToHex,
  parseAbi,
  size,
  stringToHex,
  toEventSelector,
  zeroAddress,
  type Address,
  type Hex,
  type PublicClient,
} from 'viem'
import type { Clients } from './nymTransport.js'

export const tokens = {
  WBNB: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
  USDT: '0x55d398326f99059ff775485246999027b3197955',
  USDC: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
  CAKE: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82',
} as const
export const router = '0x10ed43c718714eb63d5aa57b78b54704e256024e'
export const factory = '0xca143ce32fe78f1f7019d7d551a6402fc5350c73'
export const exampleOwner = '0x8894e0a0c962cb723c1976a4421c95949be2d4e3'
export const opWrapped = '0x4200000000000000000000000000000000000006'
export const pancake = parseAbi([
  'function getPair(address tokenA, address tokenB) view returns (address pair)',
  'function getReserves() view returns (uint112 reserve0,uint112 reserve1,uint32 blockTimestampLast)',
  'function getAmountsOut(uint256 amountIn,address[] path) view returns (uint256[] amounts)',
])
export function allowanceRisk(amount: bigint, balance: bigint) {
  return amount === 0n
    ? 'none'
    : amount === maxUint256
      ? 'unlimited'
      : amount > balance
        ? 'above current balance'
        : 'active'
}
async function snapshot(client: PublicClient, id: number) {
  const [actual, head] = await Promise.all([
    client.getChainId(),
    client.getBlockNumber({ cacheTime: 0 }),
  ])
  if (actual !== id || head <= 2n) throw Error('Invalid chain or block for ' + id)
  // Keep the snapshot just behind the tip to accommodate load-balanced nodes.
  return head - 2n
}
export async function walletMetadataShield({ bsc }: Clients, owner: Address = exampleOwner) {
  if (!isAddress(owner)) throw Error('Invalid public address')
  const blockNumber = await snapshot(bsc, 56)
  const [nativeWei, assets] = await Promise.all([
    bsc.getBalance({ address: owner, blockNumber }),
    Promise.all(
      Object.entries(tokens).map(async ([symbol, address]) => {
        const base = { address, abi: erc20Abi, blockNumber }
        const [balance, allowance] = await Promise.all([
          bsc.readContract({ ...base, functionName: 'balanceOf', args: [owner] }),
          bsc.readContract({ ...base, functionName: 'allowance', args: [owner, router] }),
        ])
        return { symbol, address, balance, allowance, risk: allowanceRisk(allowance, balance) }
      }),
    ),
  ])
  return { owner, spender: router, blockNumber, nativeWei, assets }
}
export function preview(blockNumber: bigint, amountIn: bigint, amountOut: bigint) {
  const typedData = {
    domain: { name: 'VeilRPC read-only preview', version: '1', chainId: 56 },
    primaryType: 'QuotePreview',
    types: {
      QuotePreview: [
        { name: 'router', type: 'address' },
        { name: 'tokenIn', type: 'address' },
        { name: 'tokenOut', type: 'address' },
        { name: 'amountIn', type: 'uint256' },
        { name: 'amountOut', type: 'uint256' },
        { name: 'blockNumber', type: 'uint256' },
      ],
    },
    message: { router, tokenIn: tokens.WBNB, tokenOut: tokens.USDT, amountIn, amountOut, blockNumber },
  } as const
  return { typedData, digest: hashTypedData(typedData), signed: false }
}
export async function defiQuoteSimulation({ bsc }: Clients) {
  const blockNumber = await snapshot(bsc, 56)
  const path = [tokens.WBNB, tokens.USDT] as const
  const amountIn = 10n ** 16n
  const quote = { abi: pancake, functionName: 'getAmountsOut', args: [amountIn, path] } as const
  const [pair, amounts, quoteGas] = await Promise.all([
    bsc.readContract({
      address: factory,
      abi: pancake,
      functionName: 'getPair',
      args: path,
      blockNumber,
    }),
    bsc.readContract({ ...quote, address: router, blockNumber }),
    bsc.request({
      method: 'eth_estimateGas',
      params: [{ to: router, data: encodeFunctionData(quote) }],
    }),
  ])
  if (
    pair === zeroAddress ||
    amounts.length !== 2 ||
    amounts[0] !== amountIn ||
    amounts[1] <= 0n ||
    BigInt(quoteGas) <= 0n
  )
    throw Error('Invalid Pancake V2 quote')
  const [reserveUSDT, reserveWBNB, updatedAt] = await bsc.readContract({
    address: pair,
    abi: pancake,
    functionName: 'getReserves',
    blockNumber,
  })
  // V2 token0 is the lower address (USDT). Cross-check the 25 bp V2 fee.
  const adjusted = amountIn * 9975n
  if (reserveWBNB === 0n || (adjusted * reserveUSDT) / (reserveWBNB * 10000n + adjusted) !== amounts[1])
    throw Error('Reserves do not reproduce quote')
  return {
    pair,
    blockNumber,
    reserveUSDT,
    reserveWBNB,
    updatedAt,
    quoteGasAtLatest: BigInt(quoteGas),
    ...preview(blockNumber, amountIn, amounts[1]),
  }
}
export function slot(name: 'implementation' | 'admin') {
  return numberToHex(BigInt(keccak256(stringToHex('eip1967.proxy.' + name))) - 1n, { size: 32 })
}
export function slotAddress(value: Hex | undefined) {
  if (!value || !/^0x0{24}[a-f\d]{40}$/i.test(value)) throw Error('Invalid EIP-1967 storage word')
  return BigInt(value) === 0n ? null : (('0x' + value.slice(-40)) as Address)
}
export const topics = [
  toEventSelector('Transfer(address,address,uint256)'),
  toEventSelector('Approval(address,address,uint256)'),
]
async function inspect(client: PublicClient, id: number, address: Address) {
  const blockNumber = await snapshot(client, id)
  const fromBlock = blockNumber - 1n
  const base = { address, blockNumber }
  const [code, impl, admin, logs] = await Promise.all([
    client.getCode(base),
    client.getStorageAt({ ...base, slot: slot('implementation') }),
    client.getStorageAt({ ...base, slot: slot('admin') }),
    client.request({
      method: 'eth_getLogs',
      params: [
        {
          address,
          fromBlock: numberToHex(fromBlock),
          toBlock: numberToHex(blockNumber),
          topics: [topics],
        },
      ],
    }),
  ])
  if (!code || code === '0x') throw Error('Empty contract bytecode')
  const counts = { Transfer: 0, Approval: 0 }
  for (const log of logs) {
    if (
      log.removed ||
      log.address.toLowerCase() !== address ||
      !log.blockNumber ||
      BigInt(log.blockNumber) < fromBlock ||
      BigInt(log.blockNumber) > blockNumber
    )
      throw Error('Unexpected log outside snapshot')
    const event = decodeEventLog({ abi: erc20Abi, data: log.data, topics: log.topics })
    if (event.eventName !== 'Transfer' && event.eventName !== 'Approval') throw Error('Unexpected event')
    counts[event.eventName]++
  }
  return {
    id,
    address,
    fromBlock,
    blockNumber,
    codeBytes: size(code),
    codeHash: keccak256(code),
    implementation: slotAddress(impl),
    admin: slotAddress(admin),
    counts,
  }
}
export async function contractSafetyAgent({ bsc, opbnb }: Clients) {
  const results = await Promise.allSettled([
    inspect(bsc, 56, tokens.WBNB),
    inspect(opbnb, 204, opWrapped),
  ])
  return results.map((result) => {
    if (result.status === 'rejected') throw result.reason
    return result.value
  })
}
export const flows = {
  wallet_metadata_shield: walletMetadataShield,
  defi_quote_simulation: defiQuoteSimulation,
  contract_safety_agent: contractSafetyAgent,
}
