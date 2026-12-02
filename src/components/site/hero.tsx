import { CursorGlow } from './cursor-glow'
import { HeroShowcase } from './showcase'
import { CmsActions, CommandBar } from './ui'
import type { HeroBlock } from './ui'

export function Hero({ block }: { block: HeroBlock }) {
  return (
    <section className="hero" data-enter>
      <CursorGlow />
      <div className="wrap hero-inner">
        {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
        <h1>{block.heading}</h1>
        <p className="lead">{block.lead}</p>
        <CmsActions actions={block.actions} />
        <CommandBar command={block.command} />
        {block.note ? <p className="hero-note">{block.note}</p> : null}
      </div>
      <HeroShowcase showcase={block.showcase} />
    </section>
  )
}
