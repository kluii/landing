import type { ReactNode } from 'react'
import './global.css'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        {children}
        <footer className="mt-auto border-t border-fd-border py-5 text-center text-xs opacity-70">
          Made with {'<'}3 by{' '}
          <a className="underline" href="https://wyliam.dev" target="_blank" rel="noreferrer">
            Wyliam
          </a>
        </footer>
      </body>
    </html>
  )
}
