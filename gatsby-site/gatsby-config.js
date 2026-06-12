require('dotenv').config({
  path: `.env.${process.env.NODE_ENV}`,
})

module.exports = {
  siteMetadata: {
    title: 'Secret Garden',
    description: 'Detailed care guides for 15 plants, written by expert botanists.',
    siteUrl: 'https://secret-garden.example.com',
  },
  plugins: [
    {
      resolve: 'gatsby-source-datocms',
      options: {
        apiToken: process.env.DATOCMS_API_TOKEN,
        // Omit `environment` to use the primary environment
        ...(process.env.DATOCMS_ENVIRONMENT && {
          environment: process.env.DATOCMS_ENVIRONMENT,
        }),
      },
    },
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
  ],
}
