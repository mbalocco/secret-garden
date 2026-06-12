import * as React from 'react'
import { Link, useStaticQuery, graphql } from 'gatsby'

// heroPage=true  → starts transparent, transitions to solid on scroll
// heroPage=false → always solid (authors page, 404)
export function Nav({ heroPage = true }) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    if (!heroPage) return
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [heroPage])

  const cls = [
    'nav',
    !heroPage ? 'nav--solid is-scrolled' : scrolled ? 'is-scrolled' : '',
  ].filter(Boolean).join(' ')

  return (
    <nav className={cls} id="nav" aria-label="Site navigation">
      <div className="wrap">
        <div className="nav__row">
          <Link to="/" className="nav__logo">Secret Garden</Link>
          <ul className="nav__links" role="list">
            <li><Link to="/#plants">The Collection</Link></li>
            <li><Link to="/authors/">Botanists</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
