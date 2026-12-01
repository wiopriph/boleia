# boleia-web

Web client of Boleia (intercity carpooling in Angola, pt-AO, Multicaixa Express payments). Nuxt 4 +
Nuxt UI 4 + @nuxtjs/supabase. The backend is the sibling repo `../boleia-db` (Supabase: Postgres, RLS,
RPC, Edge Functions); there is no API server, the client talks to Supabase directly.

## Read first

- `../boleia-db/docs/api.md`: the contract (RPC, views, jsonb shapes, error codes, realtime, functions).
- `../boleia-db/docs/spec.md`: the spec; sections 5, 7, 9, 11, 12 matter for the client.
- `../boleia-db/docs/flows.md`: every branch of the product as diagrams (derived from the spec).
- `types/database.ts` is a copy from boleia-db: `npm run sync-types`, never edit by hand.
- `types/rpc.ts`: hand-written shapes of jsonb arguments and results (api.md "Формы jsonb").

## Rules

- Writes only via `useRpc().rpc(...)`; `from().insert/update` only for own `profiles`, `devices`,
  `notifications.read_at`. Money and statuses come from RPC results and views, never computed here.
- Errors: RPC raise `BOLEIA_<CODE>`, functions return `{ code }`. `useBoleiaError` maps codes through
  `app/utils/errors.ts`, the only text dictionary. Database messages are never shown.
- Realtime: exactly three subscriptions (passenger bookings, driver bookings, open chat); the chat one
  lives only on the open chat screen. Everything else is a pull on screen open.
- Phone of the other party only via `reveal_contact`; "Ligar" is a `tel:` link.
- Images are compressed on the client before upload to Storage (`<uid>/<file>`, 5 MiB limit).
- Only pt-AO, formal address (você: "Reserve", "o seu lugar"), never tu. Texts live in components. Money as `8 000 Kz` (`formatKz`), time in Africa/Luanda
  (`app/utils/dates.ts`). Statuses and money always in words and digits, never color alone.
- Nuxt UI components only (Lucide icons), one accent color, mobile first, one primary action per screen.
- Design system: `docs/design-system.md`. Every page is `UiPage` (same 1200px container, no `max-w-*`
  on a page), side context goes to `UiSplit`, account and admin share `UiSectionShell`; type, radii
  and spacing only from the tokens in `app/assets/css/main.css`.
- Secrets: only `SUPABASE_URL` and the anon key via `.env`, never committed.
- Missing field or RPC: stop and describe what boleia-db needs; no client-side workarounds.
- SSR data must be the value returned from `useAsyncData` (or live in `useState`): refs filled as a
  side effect inside the handler are empty after hydration.

## Workflow

Each screen: short description (data, RPC, states) -> approval -> code -> check in the browser against
the shared cloud project with the test users from api.md (OTP 123456) -> `npm run typecheck`,
`npm run lint` -> commit to `master`. Commit messages in English, short, spec section in the body.
Deploy target is Cloudflare Workers (`wrangler.jsonc`).
Manual test cases and the 15-minute pre-deploy check: `docs/test-plan.md`.

## Gotchas

- `h3` 1.x is a direct devDependency on purpose: npm otherwise hoists h3 2.x from eslint's config
  inspector, and `@nuxtjs/supabase` then imports the wrong major (`event.req.headers.get is not a function`).
- Node 24 / npm 11 everywhere (`.node-version`): npm 10 resolves peer dependencies differently and
  `npm ci` rejects this lock file ("Missing: eslint@10 ... from lock file"), which broke the first
  Cloudflare build on its default Node 22.
- Port 3000 is taken by Docker (local Supabase); `npm run dev` moves to 3001.
- Composables that `await` (useAsyncData) lose the Nuxt instance afterwards: call head composables
  before the await with reactive getters, wrap the rest in `nuxtApp.runWithContext`.
- Static pages are markdown in `content/paginas/<slug>.md` (rendered by `app/pages/[slug].vue`), optional
  route texts in `content/rotas/<origem>/<destino>.md`, optional city texts in `content/cidades/<cidade>.md`.
  A new collection in `content.config.ts` needs a restart of the dev server. A city is `/boleias/<origem>`,
  a route is `/boleias/<origem>/<destino>`: two pages, the address says which one it is (`cityPath`,
  `routePath` in `shared/utils`, the sitemap uses them too). The page only loads the data; head and
  markup live in `Boleias/CityView.vue` and `Boleias/RouteView.vue`. Other spellings (`places.aliases`,
  upper case) and the old route address `/boleias/<origem>-<destino>` answer 301 to the page of the
  slugs (`usePlaceAliases`, asked only on a miss). `@nuxt/content` uses D1 (binding `DB`) on Workers
  and `node:sqlite` locally; on the server import `queryCollection` from `@nuxt/content/server`.
- The Worker runs in London next to Supabase (`placement` in `wrangler.jsonc`), the content D1 is in
  Western Europe for the same reason. A page should load its data in one round of parallel queries
  (`useRoutePages`): every extra round is one more trip to the database.
- robots `disallow` entries are prefix matches: `/conta` also closes `/contactos`, so it is `/conta/`.
- The Workers build of nuxt-og-image needs `@resvg/resvg-wasm`; `@resvg/resvg-js` only serves local dev.
- Admin (`/admin/*`, `useAdmin`): reads go through RLS (`is_admin()` sees every row, `my_bookings`
  included), actions are RPCs confirmed in `Admin/ActionModal.vue`. `payments` has column grants:
  select only the columns listed in `useAdmin`, `select('*')` is rejected.
  Money screen: balances and the refund queue come from `admin_ledger_balances` / `admin_refund_queue`
  (boleia-db 0018); the manual refund button is shown only for `is_manual` rows.
- Worker `vars` override runtime config only for keys declared in `runtimeConfig` at build time.
  `wrangler dev` lets `.env` override `vars`; pass `--env-file` to check the values a deploy will
  really use.
- SEO: indexable pages are the home page, `/boleias/*` and the static texts; search results and
  trips are `noindex, follow` (trips expire in days, their value is the share preview). Each public
  page calls `defineOgImage('Page', { title, subtitle })` itself (for `/boleias/*` its view component
  does): an app-level default merges its props into the trip image. The site is always open to indexing; `/pesquisa`, `/entrar` and
  `/publicar` are not in robots `disallow` on purpose, a crawler has to reach them to see `noindex`;
  `routeRules` in `nuxt.config.ts` repeat it, otherwise the `X-Robots-Tag` header says `index`.
- Login: Supabase Auth generates and checks the OTP, SMS go out through the `send-sms` hook in
  boleia-db (castbrick). `UiTurnstile` on `/entrar` yields a single-use token for every code request
  (`sendCode(phone, captchaToken)`); it renders only when `NUXT_PUBLIC_TURNSTILE_SITE_KEY` is set.
- Theme: `ui.colorMode` stays `false`; the class `dark` on `<html>` comes from our own script in `<head>`
  (`utils/theme.ts`: the switch, otherwise night in Luanda; the system theme is not asked) and `plugins/theme.client.ts` keeps it
  in step. The server renders one HTML for both themes, so templates use `dark:` classes and never
  `useTheme().isDark`. Details in `docs/design-system.md`.
- `error.vue` replaces the whole app, `app.vue` included: what every page needs in `<head>` (theme
  script, lang, icons) lives in `useAppHead()` and both call it.
- nuxt-og-image: templates live in `app/components/OgImage/<Name>.satori.vue` (the renderer suffix is
  required), pages call `defineOgImage('<Name>', props)`; in satori stack blocks with fixed margins,
  `justify-between` over the full height clips the bottom. A component nested in a template renders
  nothing: the logo is inlined in each one (paths from `utils/logo.ts`).
  The road scene is the block's `background-image` (`og-scene.svg` as a data URI): an absolutely
  placed `<img>` covers the text.
