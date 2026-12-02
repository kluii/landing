import { FeatureIcon } from './ui'
import type { HeroBlock } from './ui'

type Showcase = NonNullable<HeroBlock['showcase']>

function Board({ columns }: { columns: NonNullable<Showcase['columns']> }) {
  return (
    <div className="board" aria-hidden="true">
      <div className="board-bar">
        <div className="board-title">
          <span className="board-dot" />
          Roadmap
          <span className="board-count">Q4</span>
        </div>
        <div className="board-tabs">
          <span className="is-active">Board</span>
          <span>List</span>
          <span>Timeline</span>
        </div>
        <div className="board-people">
          <span className="avatar">WL</span>
          <span className="avatar">AK</span>
          <span className="avatar avatar-muted">+3</span>
        </div>
      </div>

      <div className="board-columns">
        {columns.map((column) => (
          <div className="board-column" key={column.id ?? column.title}>
            <div className="column-head">
              <span>{column.title}</span>
              <span className="column-count">{column.cards?.length ?? 0}</span>
            </div>
            <div className="column-cards">
              {(column.cards ?? []).map((card) => (
                <div className="board-card" key={card.id ?? card.title}>
                  <p className="card-title">{card.title}</p>
                  <div className="card-meta">
                    {card.tag ? <span className="tag">{card.tag}</span> : null}
                    {card.meta ? <span>{card.meta}</span> : null}
                  </div>
                </div>
              ))}
              <div className="column-add">+ Add card</div>
            </div>
          </div>
        ))}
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
      <div className={`plate plate-${showcase.type}`}>
        {showcase.type === 'board' ? <Board columns={showcase.columns ?? []} /> : null}
        {showcase.type === 'terminal' ? (
          <Terminal label={showcase.terminalLabel} code={showcase.terminalCode} />
        ) : null}
        {showcase.caption ? <p className="plate-caption">{showcase.caption}</p> : null}
      </div>
    </div>
  )
}

export function FeatureVisual({
  visual,
  reverse,
}: {
  visual: {
    type?: 'list' | 'terminal' | 'image' | null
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
            <span>Action</span>
            <span>Key</span>
          </div>
          {(visual.items ?? []).map((item) => (
            <div className="ledger-row" key={item.id ?? item.label}>
              <span>{item.label}</span>
              <span className="ledger-key">{item.meta}</span>
            </div>
          ))}
          <div className="ledger-foot">
            <FeatureIcon name="bolt" />
            <span>Every action has a key.</span>
          </div>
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
