const wallet = '0x1111111111111111111111111111111111111111'
const other = '0x2222222222222222222222222222222222222222'
const wbnb = '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c'
const usdt = '0x55d398326f99059ff775485246999027b3197955'
const router = '0x10ed43c718714eb63d5aa57b78b54704e256024e'
const word = (value: string) => value.slice(2).padStart(64, '0')
const rpc = (id: number, method: string, ...params: unknown[]) => ({ jsonrpc: '2.0', id, method, params })

export const examples = [
  { name: 'MetaMask Portfolio Batch', request: [
    rpc(1, 'eth_getBalance', wallet, 'latest'),
    rpc(2, 'eth_getBalance', other, 'latest'),
    rpc(3, 'eth_call', { to: wbnb, data: '0x70a08231' + word(wallet) }, 'latest'),
  ] },
  { name: 'DEX Quote + Approval', request: [
    rpc(1, 'eth_call', { from: wallet, to: router, data: '0xd06ca61f' +
      ['0x2386f26fc10000', '0x40', '0x2', wbnb, usdt].map(word).join('') }, 'latest'),
    rpc(2, 'eth_sendTransaction', { from: wallet, to: usdt, data: '0x095ea7b3' + word(router) + word('0xde0b6b3a7640000') }),
  ] },
  { name: 'Signed Tx Broadcast', request: rpc(1, 'eth_sendRawTransaction', '0x02…redacted') },
  { name: 'Agent Multi-Contract Poll', request: [wbnb, usdt, router].map((address, i) => rpc(i + 1, 'eth_getCode', address, 'latest')) },
].map(({ name, request }) => ({ name, text: JSON.stringify(request, null, 2) }))

export const controls = {
  sphinx: '5-Hop Sphinx', split: 'Batch Split', jitter: 'Timing Jitter',
  failClosed: 'Fail-Closed Block', scrub: 'Header Scrubbing',
}
type Control = keyof typeof controls
export type Policy = Record<Control, boolean>
export const direct: Policy = { sphinx: false, split: false, jitter: false, failClosed: false, scrub: false }

export function exportPolicy(policy: Policy) {
  return JSON.stringify({
    format: 'veilrpc.policy/v1',
    mode: 'simulation-only',
    defenses: Object.fromEntries(Object.keys(controls).map(key => [key, policy[key as Control] === true])),
  }, null, 2)
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function inspect(text: string) {
  if (text.length > 262144) return { error: 'Use a smaller sample (up to 262,144 characters).' } as const
  let input: unknown
  try {
    input = JSON.parse(text)
  } catch {
    return { error: 'Enter valid JSON. Check quotes, commas and closing brackets.' } as const
  }
  const batch: unknown[] = Array.isArray(input) ? input : [input]
  if (!batch.length) return { error: 'Add at least one request to the batch.' } as const

  const addresses = new Set<string>()
  const fields: string[] = []
  const methods = new Map<string, number>()
  let broadcasts = 0
  let addressFields = 0
  for (const [i, call] of batch.entries()) {
    if (!record(call) || call.jsonrpc !== '2.0' || typeof call.method !== 'string' || !call.method.trim() ||
        ('params' in call && !Array.isArray(call.params) && !record(call.params)) ||
        ('id' in call && call.id !== null && typeof call.id !== 'string' && typeof call.id !== 'number')) {
      return { error: `Request ${i + 1} needs jsonrpc "2.0", a method, optional array/object params and a valid id.` } as const
    }
    const method = call.method
    methods.set(method, (methods.get(method) ?? 0) + 1)
    if (/^(eth_send|eth_sign|personal_|wallet_send)/i.test(method)) broadcasts++

    // Walk named and positional params iteratively, without decoding opaque signed bytes.
    const stack = [{ value: call.params, path: Array.isArray(input) ? `[${i}].params` : 'params' }]
    while (stack.length) {
      const { value, path } = stack.pop()!
      if (typeof value === 'string' && /^0x[0-9a-f]{40}$/i.test(value)) {
        addresses.add(value.toLowerCase())
        addressFields++
        if (fields.length < 12) fields.push(`${path} · ${value.slice(0, 6)}…${value.slice(-4)}`)
      } else if (value && typeof value === 'object') {
        for (const [key, child] of Object.entries(value).reverse()) {
          const suffix = Array.isArray(value) ? `[${key}]` : '.' + key
          stack.push({ value: child, path: path.length > 100 ? path : path + suffix.slice(0, 50) })
        }
      }
    }
  }
  return { calls: batch.length, addresses: addresses.size, fields, addressFields, broadcasts, methods }
}

export type Inspection = Extract<ReturnType<typeof inspect>, { calls: number }>

export function risk(sample: Inspection, policy: Policy) {
  const { calls, addresses, methods, broadcasts } = sample
  const linked = calls > 1
  const repeats = calls - methods.size
  const factors: { key: Control; name: string; detail: string; weight: number; reduction: number }[] = [
    { key: 'sphinx', name: 'IP correlation', weight: 25, reduction: 25,
      detail: policy.sphinx ? 'Provider sees the mixnet exit IP.' : 'Source IP can identify the caller.' },
    { key: 'split', name: 'Batch linkage', weight: linked ? (addresses > 1 ? 20 : 10) : 0, reduction: linked ? (addresses > 1 ? 20 : 10) : 0,
      detail: !linked ? 'One call. No batch to split.' : policy.split ? 'Separate calls can still share IDs or addresses.' :
        `${calls} calls share one envelope · ${addresses} distinct addresses.` },
    { key: 'jitter', name: 'Timing fingerprint', weight: repeats ? 15 : 10, reduction: repeats ? 10 : 5,
      detail: policy.jitter ? 'Added delay blurs cadence. Patterns can persist.' : repeats ? 'Repeated methods can reveal polling habits.' : 'Arrival times can match wallet activity.' },
    { key: 'failClosed', name: 'Fallback risk', weight: 15, reduction: 15,
      detail: policy.failClosed ? 'Stop on route failure. No direct retry.' : 'A direct retry could expose the source IP.' },
    { key: 'scrub', name: 'Headers', weight: 10, reduction: 10,
      detail: policy.scrub ? 'Strip optional client identifiers at the proxy.' : 'Origin and client tags may identify the app.' },
  ]
  const payload = broadcasts ? 15 : addresses ? 10 : 5
  const baseline = factors.reduce((sum, item) => sum + item.weight, payload)
  const score = factors.reduce((sum, item) => sum - (policy[item.key] ? item.reduction : 0), baseline)
  return { factors, payload, baseline, score }
}
