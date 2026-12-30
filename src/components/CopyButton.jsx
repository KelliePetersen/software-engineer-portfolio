import { useEffect, useState } from 'react'
import CopyIcon from './icons/CopyIcon'
import CheckIcon from './icons/CheckIcon'

const MESSAGES = { copied: 'Copied', failed: "Couldn't copy" }

function CopyButton({ text, label }) {
  const [status, setStatus] = useState(null) // null | 'copied' | 'failed'

  useEffect(() => {
    if (!status) return
    const id = setTimeout(() => setStatus(null), 2000)
    return () => clearTimeout(id)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <button
        type="button"
        className="copy-btn"
        onClick={copy}
        aria-label={label}
        data-status={status ?? undefined}
      >
        {status === 'copied' ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span className="copy-status" aria-live="polite">
        {MESSAGES[status] ?? ''}
      </span>
    </>
  )
}

export default CopyButton
