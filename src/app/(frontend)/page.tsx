import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="shell">
      <p className="eyebrow">Placeholder</p>
      <h1>Klui</h1>
      <p className="lede">
        The marketing site is being rebuilt. Content will be edited in Payload, documentation
        lives in <code>content/docs</code>.
      </p>
      <nav className="links">
        <Link href="/docs">Read the docs</Link>
        <Link href="/admin">Admin panel</Link>
      </nav>
    </main>
  )
}
