import Image from 'next/image'

import type { Media } from '@/payload-types'
import { mediaPath } from '@/lib/seo'
import type { HeroBlock } from './ui'

type Showcase = NonNullable<HeroBlock['showcase']>

function ScreenshotSlot({
  screenshot,
}: {
  screenshot?: number | Media | null
}) {
  const image =
    screenshot && typeof screenshot === 'object' && screenshot.url ? (screenshot as Media) : null
  const src = mediaPath(screenshot)

  if (image && src) {
    return (
      <div className="screenshot-slot has-image">
        <Image
          src={src}
          alt={image.alt || 'Klui application screenshot'}
          width={image.width ?? 1600}
          height={image.height ?? 1000}
          sizes="(max-width: 1300px) 100vw, 1248px"
          priority
          className="screenshot-image"
        />
      </div>
    )
  }

  return (
    <div
      className="screenshot-slot is-placeholder"
      role="img"
      aria-label="Klui workspace screenshot placeholder"
    >
      <div className="screenshot-placeholder-inner">
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
        </svg>
        <span>Klui app screenshot</span>
      </div>
    </div>
  )
}

function Terminal({ label, code }: { label?: string | null; code?: string | null }) {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="terminal-label">{label || 'bash'}</span>
        <span className="terminal-meta">utf-8</span>
      </div>
      <pre className="terminal-body">
        <code>
          {(code ?? '').split('\n').map((line, index) => (
            <span
              key={index}
              className={`terminal-line${line.trim().startsWith('#') ? ' is-comment' : ''}`}
            >
              {line || ' '}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

export function HeroShowcase({ showcase }: { showcase?: Showcase | null }) {
  if (!showcase || showcase.type === 'none') return null

  return (
    <div className="wrap hero-showcase">
      {showcase.type === 'screenshot' ? (
        <ScreenshotSlot screenshot={showcase.screenshot} />
      ) : null}
      {showcase.type === 'terminal' ? (
        <div className="terminal-frame">
          <Terminal label={showcase.terminalLabel} code={showcase.terminalCode} />
        </div>
      ) : null}
    </div>
  )
}

export function FeatureVisual({
  visual,
  reverse,
}: {
  visual: {
    type?: 'list' | 'terminal' | 'image' | null
    listHeadLeft?: string | null
    listHeadRight?: string | null
    items?: { id?: string | null; label: string; meta?: string | null }[] | null
    terminalLabel?: string | null
    terminalCode?: string | null
    image?: unknown
  }
  reverse?: boolean | null
}) {
  if (!visual?.type) return null

  return (
    <div className={`feature-visual${reverse ? ' is-reverse' : ''}`}>
      {visual.type === 'list' ? (
        <div className="ledger">
          <div className="ledger-head">
            <span>{visual.listHeadLeft || 'Item'}</span>
            <span>{visual.listHeadRight || 'Detail'}</span>
          </div>
          {(visual.items ?? []).map((item) => (
            <div className="ledger-row" key={item.id ?? item.label}>
              <span>{item.label}</span>
              {item.meta ? <span className="ledger-key">{item.meta}</span> : null}
            </div>
          ))}
        </div>
      ) : null}

      {visual.type === 'terminal' ? (
        <div className="terminal-frame">
          <Terminal label={visual.terminalLabel} code={visual.terminalCode} />
        </div>
      ) : null}
    </div>
  )
}
