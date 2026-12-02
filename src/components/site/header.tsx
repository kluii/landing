'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'

import type { SiteSetting } from '@/payload-types'
import { ArrowUpRight, SmartLink, Wordmark, isExternal } from './ui'

export function SiteHeader({ settings }: { settings: SiteSetting }) {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname

  const links = settings.nav ?? []
  const close = () => setOpenPath(null)

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <SmartLink href="/" className="brand" aria-label="Klui home">
          <Wordmark priority />
        </SmartLink>

        <nav className="desktop-nav" aria-label="Main">
          {links.map((link) => (
            <SmartLink
              key={link.id ?? link.href}
              href={link.href}
              className="nav-link"
              aria-current={
                !isExternal(link.href) && link.href !== '/' && pathname.startsWith(link.href)
                  ? 'page'
                  : undefined
              }
            >
              {link.label}
            </SmartLink>
          ))}
        </nav>

        <div className="header-actions">
          <a className="pill pill-ghost header-cta" href={settings.cloudUrl}>
            {settings.cloudLabel}
            <ArrowUpRight />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div id="site-menu" className={`site-menu${open ? ' is-open' : ''}`}>
        <nav className="wrap site-menu-inner" aria-label="Main menu">
          {links.map((link) => (
            <SmartLink
              key={link.id ?? link.href}
              href={link.href}
              className="menu-link"
              onClick={close}
            >
              {link.label}
            </SmartLink>
          ))}
          <a className="pill pill-primary menu-cloud" href={settings.cloudUrl} onClick={close}>
            {settings.cloudLabel}
            <ArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  )
}
