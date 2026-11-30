export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxtjs/supabase',
    '@vueuse/nuxt',
    '@nuxtjs/seo',
    '@nuxt/content',
  ],

  // site.url comes from NUXT_PUBLIC_SITE_URL at runtime (nuxt-site-config), request origin in dev
  site: {
    name: 'Boleia',
    description: 'Boleias entre cidades em Angola com pagamento protegido.',
    defaultLocale: 'pt-AO',
  },

  // private areas: no crawling, no sitemap
  robots: {
    // robots rules are prefix matches: '/conta' would also close /contactos.
    // /pesquisa, /entrar and /publicar stay crawlable so that their noindex is seen
    disallow: ['/conta/', '/admin', '/avaliar/', '/api/'],
  },
  // the X-Robots-Tag header of these pages has to say the same as their meta robots
  routeRules: {
    '/pesquisa': { robots: 'noindex, follow' },
    '/viagem/**': { robots: 'noindex, follow' },
    '/t/**': { robots: 'noindex, follow' },
    '/entrar': { robots: 'noindex' },
    '/publicar': { robots: 'noindex' },
  },
  sitemap: {
    exclude: ['/conta/**', '/admin/**', '/entrar', '/publicar', '/avaliar/**', '/pesquisa'],
    // static texts, routes and cities come from the content collection and route_stats
    sources: ['/api/__sitemap__/urls'],
  },
  // JSON-LD: WebSite and WebPage come from the module, the organization from here
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Boleia',
      logo: '/logo.png',
      description: 'Boleias entre cidades em Angola com pagamento protegido.',
    },
  },
  linkChecker: { enabled: false },

  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      // NUXT_PUBLIC_SUPPORT_EMAIL, shown on /contactos
      supportEmail: '',
      // NUXT_PUBLIC_TURNSTILE_SITE_KEY: Cloudflare Turnstile on the login form; empty = no captcha
      turnstileSiteKey: '',
    },
  },

  css: ['~/assets/css/main.css'],

  // Keep the interface font local: builds and mobile clients need no font CDN.
  fonts: {
    families: [{ name: 'Inter', provider: 'none' }],
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    preset: 'cloudflare_module',
  },

  // D1 binding DB on Workers (wrangler.jsonc), node:sqlite in dev and at build time
  content: {
    database: { type: 'd1', bindingName: 'DB' },
    experimental: { sqliteConnector: 'native' },
    // no code blocks in the texts; shiki would add its wasm to the Worker bundle
    build: { markdown: { highlight: false } },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  supabase: {
    // url and key come from SUPABASE_URL / SUPABASE_KEY in .env
    redirect: false,
    types: '~~/types/database.ts',
    clientOptions: {
      auth: {
        // phone + OTP: no OAuth redirects, so no PKCE/url parsing needed
        flowType: 'implicit',
        detectSessionInUrl: false,
      },
    },
  },

  ui: {
    colorMode: false,

    theme: {
      // colors: ['primary', 'success', 'info', 'warning', 'error'],
    },

    experimental: {
      componentDetection: true,
    },
  },
});
