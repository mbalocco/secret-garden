import * as React from 'react'
import { Link } from 'gatsby'
import { Nav }    from '../components/Nav'
import { Footer } from '../components/Footer'
import { Seo }    from '../components/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Nav heroPage={false} />
      <main className="not-found">
        <div>
          <p className="not-found__number">404</p>
          <h1 className="not-found__title">Page not found</h1>
          <p className="not-found__text">
            This corner of the garden doesn&rsquo;t exist yet.
          </p>
          <Link to="/" className="text-link">Back to the collection</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const Head = () => <Seo title="404 — Page not found" />
