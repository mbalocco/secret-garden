# Secret Garden — Gatsby + DatoCMS

A botanical plant encyclopedia built with Gatsby 5 and powered by DatoCMS content. This is the framework version of the `static-site/` companion in this repo.

## Prerequisites

- Node.js 18+
- A DatoCMS project with the plant schema applied (run the migrations in `../migrations/` first, then seed data with `../seeds/`)

## Setup

**1. Get your API token**

In DatoCMS: Settings → API tokens → copy the **Read-only API token**.

**2. Configure the environment**

```bash
cp .env.example .env.development
```

Open `.env.development` and paste your token:

```
DATOCMS_API_TOKEN=your-read-only-token-here
```

**3. Install and run**

```bash
npm install
npm run develop
```

The site will be available at `http://localhost:8000`.

## Build for production

```bash
npm run build
npm run serve   # preview the production build at localhost:9000
```

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `src/pages/index.js` | Home — hero, featured plant, full plant grid, author teaser |
| `/plants/{slug}/` | `src/templates/plant.js` | Plant detail — care guide, modular blocks, expert tip |
| `/authors/` | `src/pages/authors.js` | Botanist profiles with their plant lists |

## How content flows from DatoCMS

### Build-time data fetching

`gatsby-source-datocms` fetches all content at build time and makes it available via GraphQL. Pages query the data they need:

```js
// Example: fetching all plants for the home page
export const query = graphql`
  query {
    allDatoCmsPlant(sort: { commonName: ASC }) {
      nodes {
        commonName
        scientificName
        slug
        photo { url alt }
      }
    }
  }
`
```

### Programmatic pages

`gatsby-node.js` calls `createPages` to generate one detail page per plant slug:

```js
data.allDatoCmsPlant.nodes.forEach(({ slug }) => {
  createPage({
    path: `/plants/${slug}/`,
    component: path.resolve('./src/templates/plant.js'),
    context: { slug },
  })
})
```

### Structured text

The plant `description` field (DatoCMS `structured_text` type) renders with the `StructuredText` component from `react-datocms`:

```jsx
import { StructuredText } from 'react-datocms'
// ...
<StructuredText data={plant.description} />
```

### Modular blocks (rich_text)

Fields like `lifecycle`, `seasonalNotes`, and `specialSections` are arrays of typed blocks. Query them with `__typename` and inline fragments, then switch on the type in JSX:

```graphql
lifecycle {
  __typename
  ... on DatoCmsSowingInfo {
    id
    seedSowingTiming
    outdoorTiming
  }
  ... on DatoCmsPropagationInfo {
    id
    method
    bestSeason
  }
}
```

```jsx
{plant.lifecycle.map(block => {
  if (block.__typename === 'DatoCmsSowingInfo') return <SowingInfo key={block.id} {...block} />
  if (block.__typename === 'DatoCmsPropagationInfo') return <PropagationInfo key={block.id} {...block} />
  return null
})}
```

### Images

DatoCMS serves images through an imgix CDN. Append URL parameters to transform on the fly — no local image processing needed:

```js
`${photo.url}?w=600&h=800&fit=crop&auto=format&q=80`
```

## Next steps

- **Author photos** — the current `author` model has no photo field; add one in DatoCMS and update the `authors.js` query and `AuthorProfile` component.
- **Preview mode** — add `gatsby-source-datocms` draft preview using the DatoCMS preview token.
- **Incremental builds** — enable Gatsby Cloud or configure webhooks to rebuild on content changes.
