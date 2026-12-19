import { listenLocal } from '../src/loopback/server.js'
import { createVeilReader } from '../src/readProvider.js'

const [chain = '56', port = '8545', ...other] = process.argv.slice(2)
if (
  !['56', '204'].includes(chain) ||
  !/^[1-9]\d{0,4}$/.test(port) ||
  +port > 65535 ||
  other.length
) {
  console.error('Usage: npm run serve-rpc -- <56|204> <port>')
  process.exit(2)
}

console.log('Opening Nym and verifying chain ' + chain + ' before accepting reads…')
try {
  const reader = await createVeilReader({
    network: chain === '56' ? 'bsc' : 'opbnb',
    route: { mode: 'auto' },
  })
  try {
    const server = await listenLocal(reader.provider, +port)
    console.log(
      'Verified chain ' + chain + ' · Read only · http://127.0.0.1:' + port + ' · Ctrl+C to stop',
    )
    const stop = async () => {
      server.close()
      await reader.close()
      process.exit(0)
    }
    process.once('SIGINT', stop)
    process.once('SIGTERM', stop)
  } catch {
    await reader.close()
    console.error('Cannot bind to 127.0.0.1:' + port + '. Try another port.')
    process.exit(1)
  }
} catch {
  console.error('Nym setup or chain verification failed. Proxy closed.')
  process.exit(1)
}
