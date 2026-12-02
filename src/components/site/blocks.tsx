import Image from 'next/image'
import { RichText } from '@payloadcms/richtext-lexical/react'

import type { Media, Page } from '@/payload-types'
import { mediaPath } from '@/lib/seo'
import { Hero } from './hero'
import { FeatureVisual } from './showcase'
import { ArrowUpRight, CmsActions, FeatureIcon, SmartLink } from './ui'

type Block = NonNullable<Page['layout']>[number]

function SectionHead({
  eyebrow,
  heading,
  lead,
}: {
  eyebrow?: string | null
  heading: string
  lead?: string | null
}) {
  return (
    <div className="section-head">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{heading}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  )
}

function FeatureSplit({ block }: { block: Extract<Block, { blockType: 'featureSplit' }> }) {
  const visual = block.visual
  const image = visual?.type === 'image' ? (visual.image as Media | number | null) : null
  const imageSrc = mediaPath(image)
  const showImage = Boolean(image && typeof image === 'object' && imageSrc)

  return (
    <section className={`section split${block.reverse ? ' split-reverse' : ''}`}>
      <div className="wrap split-grid">
        <div className="split-copy">
          {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
          <h2>{block.heading}</h2>
          <p className="body-copy">{block.body}</p>
          {block.bullets?.length ? (
            <ul className="check-list">
              {block.bullets.map((bullet) => (
                <li key={bullet.id ?? bullet.text}>
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path
                      d="M2.5 8.5 6 12l7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  {bullet.text}
                </li>
              ))}
            </ul>
          ) : null}
          {block.action?.label && block.action.href ? (
            <SmartLink href={block.action.href} className="text-link">
              {block.action.label}
              <ArrowUpRight />
            </SmartLink>
          ) : null}
        </div>

        <div className="split-visual">
          {showImage && image && typeof image === 'object' && imageSrc ? (
            <Image
              src={imageSrc}
              alt={image.alt}
              width={image.width ?? 1200}
              height={image.height ?? 800}
              sizes="(max-width: 900px) 100vw, 60vw"
              className="split-image"
            />
          ) : (
            <FeatureVisual
              visual={{
                type: visual?.type === 'terminal' ? 'terminal' : 'list',
                listHeadLeft: visual?.listHeadLeft,
                listHeadRight: visual?.listHeadRight,
                items: visual?.items,
                terminalLabel: visual?.terminalLabel,
                terminalCode: visual?.terminalCode,
              }}
            />
          )}
        </div>
      </div>
    </section>
  )
}

function FeatureGrid({ block }: { block: Extract<Block, { blockType: 'featureGrid' }> }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid-head">
          <div>
            {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
            <h2>{block.heading}</h2>
          </div>
          {block.lead ? <p className="section-lead">{block.lead}</p> : null}
        </div>
        <div className="feature-grid">
          {(block.items ?? []).map((item) => (
            <div className="feature-cell" key={item.id ?? item.title}>
              <FeatureIcon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Steps({ block }: { block: Extract<Block, { blockType: 'steps' }> }) {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} lead={block.lead} />
        <div className="steps">
          {(block.items ?? []).map((item, index) => (
            <div className="step" key={item.id ?? item.title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.code ? (
                <pre className="step-code">
                  <code>{item.code}</code>
                </pre>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq({ block }: { block: Extract<Block, { blockType: 'faq' }> }) {
  return (
    <section className="section faq-section">
      <div className="wrap faq-grid">
        <div className="faq-intro">
          {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
          <h2>{block.heading}</h2>
          {block.lead ? <p className="section-lead">{block.lead}</p> : null}
        </div>
        <div className="faq-list">
          {(block.items ?? []).map((item) => (
            <details key={item.id ?? item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-mark" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cta({ block }: { block: Extract<Block, { blockType: 'cta' }> }) {
  return (
    <section className="section cta-section">
      <div className="wrap cta-inner">
        <div className="cta-copy">
          {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
          <h2>{block.heading}</h2>
          {block.body ? <p className="body-copy">{block.body}</p> : null}
        </div>
        <div className="cta-actions">
          <CmsActions actions={block.actions} />
          {block.note ? <p className="cta-note">{block.note}</p> : null}
        </div>
      </div>
    </section>
  )
}

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] | null }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block) => {
        switch (block.blockType) {
          case 'hero':
            return <Hero key={block.id} block={block} />
          case 'featureSplit':
            return <FeatureSplit key={block.id} block={block} />
          case 'featureGrid':
            return <FeatureGrid key={block.id} block={block} />
          case 'steps':
            return <Steps key={block.id} block={block} />
          case 'faq':
            return <Faq key={block.id} block={block} />
          case 'cta':
            return <Cta key={block.id} block={block} />
          case 'richText':
            return (
              <section className="section" key={block.id}>
                <div className="wrap article-body prose">
                  <RichText data={block.content} />
                </div>
              </section>
            )
          default:
            return null
        }
      })}
    </>
  )
}
