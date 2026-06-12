import * as React from 'react'
import { graphql, Link } from 'gatsby'
import { Nav }    from '../components/Nav'
import { Footer } from '../components/Footer'
import { Seo }    from '../components/Seo'

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2)
}

// Two-phase reveal: prime which profiles are below the fold, then reveal on scroll
function useProfileReveal() {
  React.useEffect(() => {
    const profiles = Array.from(document.querySelectorAll('.author-profile'))
    if (!profiles.length) return

    const primer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          entry.target.classList.add('will-reveal')
        }
        primer.unobserve(entry.target)
      })
    }, { threshold: 0 })

    profiles.forEach(p => primer.observe(p))

    // After priming, set up the actual reveal observer
    requestAnimationFrame(() => {
      primer.disconnect()
      const revealer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            revealer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' })

      profiles.filter(p => p.classList.contains('will-reveal'))
              .forEach(p => revealer.observe(p))
    })
  }, [])
}

function AuthorProfile({ author, plants, reverse, id }) {
  const thumbUrl = (photo) =>
    photo?.url ? `${photo.url}?w=90&h=90&fit=crop&auto=format&q=80` : null

  const portraitUrl = (name) => {
    // Placeholder portraits from Unsplash — replace with a DatoCMS photo field for production
    const PORTRAITS = {
      'Elena Marchetti': 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&h=1100&fit=crop&auto=format&q=85',
      'Thomas Greaves':  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=1100&fit=crop&auto=format&q=85',
      'Suki Nakamura':   'https://images.unsplash.com/photo-1515077678510-ce3bdf418862?w=900&h=1100&fit=crop&auto=format&q=85',
    }
    return PORTRAITS[name] || null
  }

  const portrait = portraitUrl(author.name)

  return (
    <article
      className={`author-profile${reverse ? ' author-profile--reverse' : ''}`}
      id={id}
    >
      <div className="profile__photo">
        {portrait ? (
          <img
            className="profile__photo-img"
            src={portrait}
            alt={author.name}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="profile__photo-placeholder" aria-hidden="true">
            <span className="profile__photo-initials">{initials(author.name)}</span>
          </div>
        )}
      </div>

      <div className="profile__content">
        <h2 className="profile__name">{author.name}</h2>
        <p className="profile__age">{author.age} years old</p>
        <p className="profile__bio">{author.bio}</p>

        {plants.length > 0 && (
          <>
            <p className="profile__plants-label">Plant guides</p>
            <ul className="profile__plant-list" role="list">
              {plants.map(plant => {
                const thumb = thumbUrl(plant.photo)
                return (
                  <li key={plant.slug}>
                    <Link
                      to={`/plants/${plant.slug}/`}
                      className="profile__plant-item"
                      aria-label={`${plant.commonName} care guide`}
                    >
                      {thumb && (
                        <div className="profile__plant-thumb">
                          <img src={thumb} alt="" aria-hidden="true" loading="lazy" />
                        </div>
                      )}
                      <div>
                        <span className="profile__plant-name">{plant.commonName}</span>
                        <span className="profile__plant-sci">{plant.scientificName}</span>
                      </div>
                      <span className="profile__plant-arrow" aria-hidden="true">→</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </article>
  )
}

export default function AuthorsPage({ data }) {
  useProfileReveal()

  const authors = data.allDatoCmsAuthor.nodes
  const plants  = data.allDatoCmsPlant.nodes

  // Group plants by author name
  const plantsByAuthor = plants.reduce((acc, plant) => {
    const name = plant.author?.name
    if (name) {
      if (!acc[name]) acc[name] = []
      acc[name].push(plant)
    }
    return acc
  }, {})

  const authorSlug = name =>
    name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

  return (
    <>
      <Nav heroPage={false} />

      <main>
        <div className="authors-page">
          <div className="wrap">
            <header className="authors-page__header">
              <h1 className="authors-page__title">The Botanists</h1>
              <p className="authors-page__sub">
                The minds behind every care guide — field researchers, horticulturalists,
                and passionate growers.
              </p>
            </header>
          </div>

          {authors.map((author, i) => (
            <AuthorProfile
              key={author.id}
              author={author}
              plants={plantsByAuthor[author.name] || []}
              reverse={i % 2 !== 0}
              id={authorSlug(author.name)}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export const Head = () => (
  <Seo
    title="The Botanists"
    description="Meet the expert botanists who write the Secret Garden care guides."
  />
)

export const query = graphql`
  query AuthorsPageQuery {
    allDatoCmsAuthor(sort: { name: ASC }) {
      nodes {
        id
        name
        age
        bio
      }
    }
    allDatoCmsPlant(sort: { commonName: ASC }) {
      nodes {
        commonName
        scientificName
        slug
        photo {
          url
          alt
        }
        author {
          name
        }
      }
    }
  }
`
