import type { SiteSetting } from '@/payload-types'
import { SmartLink, Wordmark } from './ui'

export function SiteFooter({ settings }: { settings: SiteSetting }) {
  const columns = settings.footer?.columns ?? []
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <SmartLink href="/" className="brand" aria-label="Klui home">
            <Wordmark />
          </SmartLink>
          <p>{settings.footer?.tagline || settings.tagline}</p>
          <SmartLink className="footer-source" href={settings.githubUrl}>
            Source on GitHub
          </SmartLink>
        </div>

        {columns.map((column) => (
          <div key={column.id ?? column.title} className="footer-column">
            <p className="footer-title">{column.title}</p>
            <ul>
              {(column.links ?? []).map((link) => (
                <li key={link.id ?? link.href}>
                  <SmartLink href={link.href}>{link.label}</SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="wrap footer-bottom">
        <p>
          © {year} {settings.siteName}. {settings.footer?.note}
        </p>
        <p className="made-by">
          Made with {'<'}3 by{' '}
          <a href="https://wyliam.dev" target="_blank" rel="noreferrer">
            Wyliam
          </a>
        </p>
      </div>
    </footer>
  )
}
