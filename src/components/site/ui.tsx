import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { Page } from '@/payload-types'
import { CopyButton } from './copy-button'

type Blocks = NonNullable<Page['layout']>
export type HeroBlock = Extract<Blocks[number], { blockType: 'hero' }>
export type ActionItem = NonNullable<HeroBlock['actions']>[number]

export const isExternal = (href?: string | null) =>
  Boolean(href && (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:')))

export const opensInNewTab = (href?: string | null) =>
  Boolean(
    href &&
      ((/^(https?:)?\/\//.test(href) && !href.startsWith('mailto:')) ||
        href === '/docs' ||
        href.startsWith('/docs/')),
  )

export function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

const iconPaths: Record<string, ReactNode> = {
  board: (
    <>
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="10.5" y="4" width="5" height="10" rx="1" />
      <path d="M13 17.5h2.5" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M7 9h10M7 13h6M7 17h4" />
    </>
  ),
  bolt: <path d="M13 2 5 13h6l-1 9 8-12h-6l1-8Z" />,
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="1.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14.5v2" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 4.5 4.5" />
    </>
  ),
  api: (
    <>
      <path d="M8 7 3 12l5 5M16 7l5 5-5 5" />
      <path d="m13.5 4.5-3 15" />
    </>
  ),
}

export function FeatureIcon({ name }: { name?: string | null }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="feature-icon"
    >
      {iconPaths[name ?? 'board'] ?? iconPaths.board}
    </svg>
  )
}

export function GitHubMark({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.96 3.22 9.17 7.68 10.66.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.31-2.63 5.27-5.13 5.54.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54a11.26 11.26 0 0 0 7.67-10.66C23.25 5.48 18.27.5 12 .5Z" />
    </svg>
  )
}

export function Wordmark({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/brand/klui-white.png"
      alt="Klui"
      width={808}
      height={490}
      priority={priority}
      className="wordmark"
    />
  )
}

export function SmartLink({
  href,
  className,
  children,
  onClick,
  ...rest
}: {
  href?: string | null
  className?: string
  children: ReactNode
  onClick?: () => void
  'aria-label'?: string
}) {
  if (!href) {
    return (
      <span className={className} {...rest}>
        {children}
      </span>
    )
  }
  if (opensInNewTab(href)) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    )
  }
  if (isExternal(href)) {
    return (
      <a href={href} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  )
}

export function CmsActions({ actions }: { actions?: ActionItem[] | null }) {
  if (!actions?.length) return null
  return (
    <div className="actions">
      {actions.map((action) => (
        <SmartLink
          key={`${action.label}-${action.href}`}
          href={action.href}
          className={`btn ${action.style === 'ghost' ? 'btn-secondary' : 'btn-primary'}`}
        >
          {action.label}
          {opensInNewTab(action.href) ? <ArrowUpRight /> : null}
        </SmartLink>
      ))}
    </div>
  )
}

export function CommandBar({ command }: { command?: string | null }) {
  if (!command) return null
  return (
    <div className="command">
      <span className="command-prompt" aria-hidden="true">
        $
      </span>
      <code>{command}</code>
      <CopyButton value={command} />
    </div>
  )
}
