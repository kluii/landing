'use client'

import { useRef, useState } from 'react'

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button type="button" className="command-copy" onClick={copy} aria-label="Copy command">
      {copied ? (
        <span className="command-copied">Copied</span>
      ) : (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.2" stroke="currentColor" />
          <path d="M10.5 3.5v-1h-8v8h1" stroke="currentColor" />
        </svg>
      )}
    </button>
  )
}
