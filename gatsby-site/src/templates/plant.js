import * as React from 'react'
import { graphql, Link } from 'gatsby'
import { StructuredText } from 'react-datocms'
import { Nav }    from '../components/Nav'
import { Footer } from '../components/Footer'
import { Seo }    from '../components/Seo'

function initials(name) {
  return name?.split(' ').map(n => n[0]).join('').slice(0, 2) || '?'
}

function locationTag(loc) {
  if (loc === 'indoor')            return { cls: 'tag tag-in',   label: 'Indoor' }
  if (loc === 'outdoor')           return { cls: 'tag tag-out',  label: 'Outdoor' }
  if (loc === 'indoor_or_outdoor') return { cls: 'tag tag-both', label: 'Indoor / Outdoor' }
  return { cls: 'tag tag-both', label: loc }
}

function seasonalLabel(type) {
  const MAP = {
    blooming_season: 'Blooming',
    harvest_season:  'Harvest',
    growth_rate:     'Growth',
  }
  return MAP[type] || type
}

function CareRow({ label, value }) {
  if (!value) return null
  return (
    <div className="care-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function PlantPage({ data }) {
  const plant = data.datoCmsPlant
  if (!plant) return null

  const tag       = locationTag(plant.location)
  const heroStyle = plant.photo?.url
    ? { backgroundImage: `url(${plant.photo.url}?w=1800&auto=format&q=85)` }
    : {}

  return (
    <>
      <Nav heroPage />

      <main>
        {/* ── Hero ── */}
        <section className="plant-hero" aria-label={plant.commonName}>
          <div className="hero-bg" style={heroStyle} aria-hidden="true" />

          <Link to="/" className="hero-back">All plants</Link>

          <div className="hero-content">
            <div className="hero-tags">
              <span className={tag.cls}>{tag.label}</span>
            </div>
            <h1 className="hero-name">{plant.commonName}</h1>
            <p className="hero-sci">{plant.scientificName}</p>
          </div>
        </section>

        {/* ── Body ── */}
        <div className="plant-body">
          <div className="wrap reading">

            {/* Description */}
            {plant.description?.value && (
              <div className="desc-text">
                <StructuredText data={plant.description} />
              </div>
            )}

            {/* Core care table */}
            <p className="sec-label">Care guide</p>
            <dl className="care-table">
              <CareRow label="Light"         value={plant.light} />
              <CareRow label="Placement"     value={plant.placement} />
              <CareRow label="Watering"      value={plant.watering} />
              <CareRow label="Soil"          value={plant.soil} />
              <CareRow label="Fertilization" value={plant.fertilization} />
              <CareRow label="Hardiness"     value={plant.hardiness} />
            </dl>

            {/* Extra care characteristics */}
            {plant.extraCareCharacteristics?.length > 0 && (
              <div className="extra-care-block">
                <p className="sec-label">Additional notes</p>
                <div className="extra-care-grid">
                  {plant.extraCareCharacteristics.map(item => (
                    <div key={item.id} className="extra-care-item">
                      <p className="extra-care-feature">{item.feature}</p>
                      <p className="extra-care-value">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Lifecycle */}
            {plant.lifecycle?.length > 0 && (
              <div className="lifecycle-box">
                {plant.lifecycle.map(block => {
                  if (block.__typename === 'DatoCmsSowingInfo') {
                    return (
                      <div key={block.id}>
                        <p className="lifecycle-head">Sowing &amp; Growing</p>
                        <dl>
                          {block.seedSowingTiming && (
                            <div className="lifecycle-row">
                              <dt>Seed sowing</dt>
                              <dd>{block.seedSowingTiming}</dd>
                            </div>
                          )}
                          {block.outdoorTiming && (
                            <div className="lifecycle-row">
                              <dt>Move outdoors</dt>
                              <dd>{block.outdoorTiming}</dd>
                            </div>
                          )}
                          {block.spacing && (
                            <div className="lifecycle-row">
                              <dt>Spacing</dt>
                              <dd>{block.spacing}</dd>
                            </div>
                          )}
                          {block.depth && (
                            <div className="lifecycle-row">
                              <dt>Depth</dt>
                              <dd>{block.depth}</dd>
                            </div>
                          )}
                          {block.notes && (
                            <div className="lifecycle-row">
                              <dt>Notes</dt>
                              <dd>{block.notes}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    )
                  }

                  if (block.__typename === 'DatoCmsPropagationInfo') {
                    return (
                      <div key={block.id}>
                        <p className="lifecycle-head">Propagation</p>
                        <dl>
                          {block.method && (
                            <div className="lifecycle-row">
                              <dt>Method</dt>
                              <dd>{block.method}</dd>
                            </div>
                          )}
                          {block.bestSeason && (
                            <div className="lifecycle-row">
                              <dt>Best season</dt>
                              <dd>{block.bestSeason}</dd>
                            </div>
                          )}
                          {block.setupNotes && (
                            <div className="lifecycle-row">
                              <dt>Setup</dt>
                              <dd>{block.setupNotes}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    )
                  }

                  return null
                })}
              </div>
            )}

            {/* Seasonal notes */}
            {plant.seasonalNotes?.length > 0 && (
              <div className="seasonal-block">
                <p className="sec-label">Seasonal highlights</p>
                {plant.seasonalNotes.map(note => (
                  <div key={note.id} className="seasonal-inner">
                    <span className="seasonal-badge">{seasonalLabel(note.highlightType)}</span>
                    <p className="seasonal-text">{note.value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Special sections */}
            {plant.specialSections?.length > 0 && (
              <div className="specials-block">
                <p className="sec-label">Special care</p>
                {plant.specialSections.map(section => {
                  if (section.__typename === 'DatoCmsPruningSchedule') {
                    return (
                      <div key={section.id} className="special-box">
                        <h3 className="special-title">Pruning Schedule</h3>
                        <dl className="pruning-rows">
                          {section.summerPruning && (
                            <div className="pruning-row">
                              <dt>Summer</dt>
                              <dd>{section.summerPruning}</dd>
                            </div>
                          )}
                          {section.winterPruning && (
                            <div className="pruning-row">
                              <dt>Winter</dt>
                              <dd>{section.winterPruning}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    )
                  }

                  if (section.__typename === 'DatoCmsSpecialCareNote') {
                    return (
                      <div key={section.id} className="special-box">
                        <h3 className="special-title">{section.title}</h3>
                        <p className="special-content">{section.content}</p>
                      </div>
                    )
                  }

                  return null
                })}
              </div>
            )}

            {/* Pests & diseases */}
            {plant.pestsAndDiseases && (
              <div className="pests-block">
                <p className="sec-label">Pests &amp; diseases</p>
                <p className="pests-text">{plant.pestsAndDiseases}</p>
              </div>
            )}

            {/* Expert tip */}
            {plant.tip && (
              <div className="tip-block">
                <p className="tip-text">&#8220;{plant.tip}&#8221;</p>
                {plant.author && (
                  <div className="tip-attribution">
                    <div className="tip-avatar" aria-hidden="true">
                      {plant.author.photo?.url
                        ? <img
                            src={`${plant.author.photo.url}?w=60&h=60&fit=crop&auto=format&q=80`}
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        : <span className="tip-initials">{initials(plant.author.name)}</span>
                      }
                    </div>
                    <span className="tip-name">{plant.author.name}</span>
                    {plant.author.age && (
                      <span className="tip-role">· {plant.author.age} years old</span>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export const Head = ({ data }) => {
  const plant = data.datoCmsPlant
  return (
    <Seo
      title={plant ? `${plant.commonName} — Care Guide` : 'Plant'}
      description={plant ? `Care guide for ${plant.commonName} (${plant.scientificName}). ${plant.light || ''}` : undefined}
    />
  )
}

export const query = graphql`
  query PlantPageQuery($slug: String!) {
    datoCmsPlant(slug: { eq: $slug }) {
      commonName
      scientificName
      family
      slug
      location
      light
      placement
      watering
      soil
      fertilization
      hardiness
      pestsAndDiseases
      tip
      photo {
        url
        alt
      }
      description {
        value
      }
      extraCareCharacteristics {
        id
        feature
        value
      }
      lifecycle {
        __typename
        ... on DatoCmsSowingInfo {
          id
          seedSowingTiming
          outdoorTiming
          spacing
          depth
          notes
        }
        ... on DatoCmsPropagationInfo {
          id
          method
          bestSeason
          setupNotes
        }
      }
      seasonalNotes {
        id
        highlightType
        value
      }
      specialSections {
        __typename
        ... on DatoCmsPruningSchedule {
          id
          summerPruning
          winterPruning
        }
        ... on DatoCmsSpecialCareNote {
          id
          title
          content
        }
      }
      author {
        name
        age
        photo {
          url
        }
      }
    }
  }
`
