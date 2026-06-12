import { useStaticQuery, graphql } from 'gatsby'

export function useSiteMetadata() {
  const { site } = useStaticQuery(graphql`
    query SiteMetadataQuery {
      site {
        siteMetadata {
          title
          description
        }
      }
    }
  `)
  return site.siteMetadata
}
