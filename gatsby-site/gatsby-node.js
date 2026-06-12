const path = require('path')

// react-datocms v8 re-exports a VideoPlayer that imports @mux/mux-player-react.
// We don't use VideoPlayer, so stub the missing peer dep to keep the bundle clean.
exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: { '@mux/mux-player-react/lazy': false },
    },
  })
}

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions

  const { data, errors } = await graphql(`
    {
      allDatoCmsPlant {
        nodes {
          slug
        }
      }
    }
  `)

  if (errors) throw errors

  data.allDatoCmsPlant.nodes.forEach(({ slug }) => {
    createPage({
      path: `/plants/${slug}/`,
      component: path.resolve('./src/templates/plant.js'),
      context: { slug },
    })
  })
}
