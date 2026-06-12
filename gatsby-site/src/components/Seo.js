import * as React from 'react'
import { useSiteMetadata } from '../hooks/useSiteMetadata'

export function Seo({ title, description, children }) {
  const site = useSiteMetadata()

  const metaTitle       = title       ? `${title} — Secret Garden` : site.title
  const metaDescription = description || site.description

  return (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title"       content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      {children}
    </>
  )
}
