import Link from 'next/link'

import { ArrowUpRight, SmartLink } from '@/components/site/ui'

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
        <Link href="/" className="btn btn-primary">
          Back to the homepage
        </Link>
        <SmartLink href="/docs" className="btn btn-secondary">
          Read the docs
          <ArrowUpRight />
        </SmartLink>
      </div>
    </main>
  )
}
