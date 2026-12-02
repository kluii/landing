import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main" className="not-found wrap">
      <p className="eyebrow">404</p>
      <h1>This board has no card here.</h1>
      <p className="lead">
        The page moved, or it never existed. The documentation and the blog are still where you left
        them.
      </p>
      <div className="actions">
        <Link href="/" className="pill pill-primary">
          Back to the homepage
        </Link>
        <Link href="/docs" className="pill pill-ghost">
          Read the docs
        </Link>
      </div>
    </main>
  )
}
