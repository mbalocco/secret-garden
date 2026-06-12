import * as React from 'react'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__row">
          <span className="footer__brand">Secret Garden</span>
          <span className="footer__note">
            A DatoCMS skills demonstration &middot; &copy; {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  )
}
