# boleia-web

Web client of Boleia: intercity carpooling in Angola. Nuxt 4, Nuxt UI, Supabase.

```bash
npm install
cp .env.example .env   # SUPABASE_URL and SUPABASE_KEY (anon) of the dev project
npm run dev            # http://localhost:3000
```

Test users and the API contract: `../boleia-db/docs/api.md`. Types are synced from there with
`npm run sync-types`.

Node 24 (`.node-version`); the lock file is written by npm 11 and `npm ci` from npm 10 rejects it.

Deploy: Cloudflare Workers. `npm run build`, then `npm run cf:deploy` (`wrangler login` once).
The build bakes `SUPABASE_URL` and `SUPABASE_KEY` (anon key) from `.env`. Public runtime values live in
`wrangler.jsonc` `vars`: `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_SUPPORT_EMAIL` (shown on `/contactos`).
The site is always open to indexing. The only secret is
`NUXT_APP_SECRET` (OG image URL signing): `openssl rand -base64 36 | npx wrangler secret put NUXT_APP_SECRET`.

Login captcha: Cloudflare Turnstile protects "send the code" from SMS pumping. The site key goes to
`NUXT_PUBLIC_TURNSTILE_SITE_KEY` (a `wrangler.jsonc` var, `.env` locally; empty = no widget), the
secret key to Supabase (Authentication -> Attack Protection -> Turnstile). Put the site key live
first and enable it in Supabase second. Once Supabase enforces it, every client has to send a token:
the Flutter app, `scripts/edge-smoke.sh --cloud` and any OTP request made by hand. Add `localhost` to
the widget hostnames for local development.
Static texts (`content/`) are served by `@nuxt/content` from the D1 binding `DB`: the database
`boleia-content-eu`, created by hand in Western Europe and bound by id in `wrangler.jsonc`. The Worker
itself runs next to Supabase (`placement`, AWS London), not next to the visitor.
