import * as React from 'react'
import { graphql, Link } from 'gatsby'
import { Nav }    from '../components/Nav'
import { Footer } from '../components/Footer'
import { Seo }    from '../components/Seo'

// Derive initials from full name
function initials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2)
}

// Map location enum to tag class
function locationTag(loc) {
  if (loc === 'indoor')          return { cls: 'tag tag-in',   label: 'Indoor' }
  if (loc === 'outdoor')         return { cls: 'tag tag-out',  label: 'Outdoor' }
  if (loc === 'indoor_or_outdoor') return { cls: 'tag tag-both', label: 'Indoor / Outdoor' }
  return { cls: 'tag tag-both', label: loc }
}

// Reveal plant cards with IntersectionObserver
function usePlantReveal() {
  React.useEffect(() => {
    const cards = document.querySelectorAll('.plant-card')
    if (!cards.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('ready'), i * 50)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    cards.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])
}

function PlantCard({ plant }) {
  const tag = locationTag(plant.location)
  const imgSrc = plant.photo?.url
    ? `${plant.photo.url}?w=600&h=800&fit=crop&auto=format&q=80`
    : null

  return (
    <Link
      to={`/plants/${plant.slug}/`}
      className="plant-card"
      aria-label={`${plant.commonName} care guide`}
    >
      <div className="card-photo">
        {imgSrc && (
          <img
            src={imgSrc}
            alt={plant.photo.alt || plant.commonName}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="card-body">
        <div className="card-tags">
          <span className={tag.cls}>{tag.label}</span>
        </div>
        <p className="card-name">{plant.commonName}</p>
        <p className="card-sci">{plant.scientificName}</p>
        <p className="card-fam">{plant.family}</p>
      </div>
    </Link>
  )
}

export default function HomePage({ data }) {
  usePlantReveal()

  const featured = data.featured
  const plants   = data.allDatoCmsPlant.nodes
  const authors  = data.allDatoCmsAuthor.nodes

  // Count plants per author
  const plantsByAuthor = plants.reduce((acc, p) => {
    const name = p.author?.name
    if (name) acc[name] = (acc[name] || 0) + 1
    return acc
  }, {})

  const AUTHOR_ROLES = {
    'Elena Marchetti': 'Tropical plants & rare climbers',
    'Thomas Greaves':  'Edibles, succulents & orchids',
    'Suki Nakamura':   'Herbs, roses & easy-care plants',
  }

  const featuredImg = featured?.photo?.url
    ? `${featured.photo.url}?w=1200&h=1400&fit=crop&auto=format&q=85`
    : null

  return (
    <>
      <Nav heroPage />

      <main>
        {/* ── Hero ── */}
        <section className="hero" aria-label="Introduction">
          <div
            className="hero__bg"
            aria-hidden="true"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1471086569966-db3eebc25a59?w=1800&auto=format&q=80')`,
            }}
          />
          <div className="wrap">
            <div className="hero__body">
              <h1 className="hero__title">Secret<br />Garden</h1>
              <p className="hero__sub">
                Detailed care guides for {plants.length} plants, written by expert botanists.
                A living reference built on DatoCMS.
              </p>
            </div>
          </div>
          <div className="hero__scroll" aria-hidden="true">Scroll</div>
        </section>

        {/* ── Featured plant ── */}
        {featured && (
          <section className="featured" aria-label="Featured plant">
            <div className="wrap">
              <div className="featured__grid">
                <div className="featured__frame">
                  {featuredImg && (
                    <img
                      className="featured__img"
                      src={featuredImg}
                      alt={featured.photo?.alt || featured.commonName}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <div>
                  <p className="featured__label">Featured Plant</p>
                  <h2 className="featured__name">{featured.commonName}</h2>
                  <p className="featured__sci">{featured.scientificName}</p>
                  <p className="featured__fam">{featured.family}</p>
                  <dl className="care-facts">
                    {featured.light && (
                      <div className="care-fact">
                        <dt>Light</dt>
                        <dd>{featured.light}</dd>
                      </div>
                    )}
                    {featured.watering && (
                      <div className="care-fact">
                        <dt>Water</dt>
                        <dd>{featured.watering}</dd>
                      </div>
                    )}
                    {featured.placement && (
                      <div className="care-fact">
                        <dt>Setting</dt>
                        <dd>{featured.placement}</dd>
                      </div>
                    )}
                    {featured.soil && (
                      <div className="care-fact">
                        <dt>Soil</dt>
                        <dd>{featured.soil}</dd>
                      </div>
                    )}
                  </dl>
                  <Link to={`/plants/${featured.slug}/`} className="text-link">
                    Full care guide
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Plant grid ── */}
        <section id="plants" className="collection" aria-label="All plants">
          <div className="wrap">
            <div className="collection__head">
              <h2 className="collection__title">The Collection</h2>
              <span className="collection__count">{plants.length} species</span>
            </div>
            <div className="plant-grid" role="list">
              {plants.map(plant => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Authors teaser ── */}
        <section id="authors" className="authors-teaser" aria-label="Contributing botanists">
          <div className="wrap">
            <div className="authors-teaser__head">
              <h2 className="authors-teaser__title">Contributing Experts</h2>
              <p className="authors-teaser__sub">
                Each guide is written by a botanist who has spent years working
                with these species in the field and at home.
              </p>
            </div>
            <div className="authors-teaser__grid">
              {authors.map(author => {
                const avatarSrc = author.photo?.url
                  ? `${author.photo.url}?w=136&h=136&fit=crop&auto=format&q=80`
                  : null
                return (
                <div key={author.id} className="author-card">
                  <div className="author-card__avatar" aria-hidden="true">
                    {avatarSrc
                      ? <img src={avatarSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <span className="author-card__initials">{initials(author.name)}</span>
                    }
                  </div>
                  <div>
                    <span className="author-card__name">{author.name}</span>
                    <span className="author-card__role">
                      {AUTHOR_ROLES[author.name] || 'Botanist'}
                    </span>
                    <span className="author-card__count">
                      {plantsByAuthor[author.name] || 0} guides
                    </span>
                  </div>
                </div>
                )
              })}
            </div>
            <Link to="/authors/" className="text-link">Full profiles</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export const Head = ({ data }) => (
  <Seo description="Detailed care guides for 15 plants, written by expert botanists. Built on DatoCMS." />
)

export const query = graphql`
  query HomePageQuery {
    featured: datoCmsPlant(slug: { eq: "monstera" }) {
      commonName
      scientificName
      family
      slug
      light
      watering
      placement
      soil
      photo {
        url
        alt
      }
    }
    allDatoCmsPlant(sort: { commonName: ASC }) {
      nodes {
        id
        commonName
        scientificName
        family
        slug
        location
        photo {
          url
          alt
        }
        author {
          name
        }
      }
    }
    allDatoCmsAuthor(sort: { name: ASC }) {
      nodes {
        id
        name
        bio
        age
        photo {
          url
          alt
        }
      }
    }
  }
`
