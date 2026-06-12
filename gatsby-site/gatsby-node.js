const path = require('path')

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
