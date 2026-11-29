import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import './styles.css'

export const metadata: Metadata = {
  description: 'Klui — a disposable kanban for people and agents.',
  title: 'Klui',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
