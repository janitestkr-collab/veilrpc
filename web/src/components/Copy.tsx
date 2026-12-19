import { useEffect, useState } from 'react'
import { Glyph } from './Icons'

export function Copy({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), status === 'Copied' ? 2000 : 5000)
    return () => clearTimeout(timer)
  }, [status])
  return <button className="btn-secondary copy-button" data-copied={status === 'Copied'}
    aria-live="polite" disabled={!text} onClick={async () => {
      try {
        await navigator.clipboard.writeText(text)
        setStatus('Copied')
      } catch {
        setStatus('Select and copy manually')
      }
    }}>
    <Glyph name={status === 'Copied' ? 'check' : 'copy'} />{status || label}
  </button>
}
