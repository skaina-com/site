const site = {
  url: 'https://skaina.com',
  title: 'Skaina — Proof of Reality in an AI World.',
  description:
    'Skaina is the decentralized trust layer for AI—cryptographically verifying human-created content, authentic training datasets, and digital provenance on-chain.',
  image: 'https://skaina.com/og-banner.jpg', // put the banner (1200x630 crop) in static/og-banner.jpg
  keywords: [
    'AI',
    'proof of reality',
    'content authenticity',
    'data provenance',
    'blockchain',
  ].join(', '),
}

export default {
  target: 'static',

  env: process.env,

  head: {
    title: 'Skaina',
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#05080f' },
      { name: 'color-scheme', content: 'dark' },

      // Primary meta tags
      { hid: 'title', name: 'title', content: site.title },
      { hid: 'description', name: 'description', content: site.description },
      { hid: 'keywords', name: 'keywords', content: site.keywords },

      // Open Graph / Facebook
      { hid: 'og:type', property: 'og:type', content: 'website' },
      { hid: 'og:url', property: 'og:url', content: site.url },
      { hid: 'og:title', property: 'og:title', content: site.title },
      {
        hid: 'og:description',
        property: 'og:description',
        content: site.description,
      },
      { hid: 'og:image', property: 'og:image', content: site.image },

      // Twitter
      {
        hid: 'twitter:card',
        property: 'twitter:card',
        content: 'summary_large_image',
      },
      { hid: 'twitter:url', property: 'twitter:url', content: site.url },
      { hid: 'twitter:title', property: 'twitter:title', content: site.title },
      {
        hid: 'twitter:description',
        property: 'twitter:description',
        content: site.description,
      },
      { hid: 'twitter:image', property: 'twitter:image', content: site.image },
    ],
    link: [
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
    script: (() => {
      const tags = []

      if (process.env.BTW_SO_ENABLED === 'true') {
        tags.push({
          hid: 'btw-widget',
          async: true,
          defer: true,
          id: 'btw-widget',
          'data-project-code': process.env.BTW_SO_PROJECT_CODE,
          'data-iframe-domain': 'https://app.btw.so',
          'data-conversations-domain': 'https://conversations.btw.so',
          'data-events-domain': 'https://events.btw.so',
          'data-events-secret': process.env.BTW_SO_EVENTS_SECRET,
          src: 'https://conversations.btw.so/widget/dist/btw.js',
        })
      }

      return tags
    })(),
  },

  css: ['~/assets/css/normalize.css', '~/assets/css/styles.css', '@/assets/css/whitepaper.css'],

  plugins: [

  ],

  components: ['~/components', '~/components/lib'],

  buildModules: [
    '@nuxtjs/eslint-module',
    '@nuxtjs/stylelint-module',
    '@nuxtjs/google-fonts',
  ],

  modules: ['@nuxtjs/axios', '@nuxt/content', '@nuxtjs/gtm'],

  gtm: {
    id: process.env.GOOGLE_TAG_MANAGER_ID,
    enabled: process.env.NODE_ENV === 'production',
    debug: process.env.NODE_ENV === 'development',
    pageTracking: true,
    pageViewEventName: 'page-view',
  },

  axios: {},

  content: {},

build: {
  postcss: {
    plugins: {
      'postcss-import': true,
      'postcss-url': true,
      'postcss-preset-env': {
        stage: 2, // IMPORTANT
      },
      cssnano: false, // IMPORTANT
    },
  },
},


  googleFonts: {
    families: {
      Poppins: [400, 500, 600, 700, 800],
      // Still used by inner pages/components until they're migrated:
      Montserrat: [500, 600, 700],
      Play: [400, 700],
      Rajdhani: [400, 500, 600, 700],
      Roboto: [400, 500, 700, 900],
      Sora: [300, 400, 600, 700],
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
    preload: true,
  },
  generate: {
    fallback: true,
  },
}
