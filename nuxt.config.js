import products from "./data/products";

export default {
  target: 'static',
  
  // Headers of the page
  head: {
    title: "Graiguenamanagh | Village of the Monks",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: "Website about Graignamanagh and the surrounding areas in County Kilkenny."
      },
      // OpenGraph data (Most widely used)
      {hid: 'og:title', property: 'og:title', content: 'Graiguenamanagh | Village of the Monks'},
      {hid: 'og:site_name', property: 'og:site_name', content: 'Village of the Monks'},
      // The list of types is available here: http://ogp.me/#types
      {hid: 'og:type', property: 'og:type', content: 'website'},
      {hid: 'og:image', property: 'og:image', content: 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-medium.jpg'},
      // Often the same as your meta description, but not always.
      {hid: 'og:description', property: 'og:description', content: 'Graiguenamanagh or Graignamanagh is a town in Kilkenny. Considered to be one of the most beautiful areas in the southeast of Ireland.'},

      // Twitter card
      {hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image'},
      {hid: 'twitter:title', name: 'twitter:title', content: 'Graiguenamanagh | Village of the Monks'},
      {hid: 'twitter:description', name: 'twitter:description', content: 'Graiguenamanagh or Graignamanagh is a town in Kilkenny. Considered to be one of the most beautiful areas in the southeast of Ireland.'},
      // Your twitter handle, if you have one.
      {name: 'twitter:creator', content: '@scottyzen'},
      {hid: 'twitter:image', name: 'twitter:image', content: 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-medium.jpg'}
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: (process.env.NODE_ENV !== 'production') ? "/favicon-dev.ico" : "/favicon.ico" },
    ]
  },
  // Global CSS
  css: ['~/assets/mixins.scss'],
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    // '@nuxtjs/tailwindcss',
    'nuxt-windicss',
    ['@nuxtjs/google-analytics', { id: 'UA-78738454-1' }]
  ],
  modules: [
    '@nuxtjs/pwa',
    '@nuxtjs/sitemap'
  ],
  pwa: {
    meta: {
      ogType: false,
      ogTitle: false,
      ogSiteName: false,
      ogDescription: false,
      ogImage: false
    }
  },
  sitemap: {
    hostname: 'https://villageofthemonks.com',
    path: '/sitemap.xml',
    gzip: true,
    trailingSlash: true,
    routes: [],
    exclude: ['/index_backup', '/ask-graig/thanks']
},
  pageTransition: {
    name: 'fade',
    mode: 'out-in'
  },
  generate: {
    routes: products.map((product) => `/product/${product.uid}`)
  },
  components: true
}
