# Boleia design system

Rules for every screen of the web client. The theme lives in `app/assets/css/main.css` (tokens,
shared classes) and `app/app.config.ts` (Nuxt UI component defaults); this file says how to use them.
When a screen needs something that is not here, add it here first.

## Page frame

Every page has the same width. One container (`--ui-container`, 1200px, Nuxt UI gutters) holds the
header, the page and the footer, so the page title starts under the logo and the content ends under
the header's right edge.

| Frame | Component | Used by |
| --- | --- | --- |
| Page | `UiPage` | every public page |
| Section with navigation | `UiSectionShell` + `UiPage` | `/conta/*`, `/publicar`, `/avaliar/*` (through `AppAccountNav` in the layout), `/admin/*` |
| Hero | `UiHero` with a scene, then `UiPage` | home page, `/condutores` |
| Intro band | `<section class="page-intro"><UContainer class="py-6 sm:py-8">` | search form on `/pesquisa`, `/boleias/*` |
| Centered message | `UContainer` with `max-w-md` | `/entrar`, error and "not found" screens only |

- Never set `max-w-*` on a page container. A page is as wide as the container.
- `UiPage` adds the vertical rhythm (`py-8 sm:py-10`). Inside `UiSectionShell` it drops its own
  container, so the same page component works in both frames.
- The section navigation is a left column (14rem) on desktop and a dropdown on phones.

## Layouts inside a page

| Layout | How | When |
| --- | --- | --- |
| One column | content directly in `UiPage` | lists, dashboards, account screens |
| Content and side column | `UiSplit` (`minmax(0,1fr)` + 22rem, sticky side) | trip, route, city, help pages, public profile |
| Narrow content | `.measure-form` (36rem) or `.measure-text` (48rem) on the block | single-task forms, long text |

Narrow content keeps the page's left edge; it is never centered. The side column carries context
(price and booking, trust, related links), never the primary action of another screen. On phones it
follows the content; `isAsideFirstOnPhone` puts it first when it has to be read before the list.

## Type

Inter, local variable font. Six sizes, no others.

| Role | Class | Size |
| --- | --- | --- |
| Page title, one per page | `.page-title` (through `UiPageHeader`) | 28 / 32px |
| Section title on the page | `.section-title` | 22 / 24px |
| Card title | `.card-title` | 18px |
| Body | default | 16px |
| Secondary text, meta | `text-sm text-muted` | 14px |
| Group label, eyebrow | `.group-label`, `.eyebrow` | 12px, uppercase |

`.eyebrow` is brand-colored and sits above a title; `.group-label` is muted and names a group inside
a page (a day in a list, a block of a dashboard). Money and times use `tabular-nums`.

## Color

The palette is the mobile app's (`boleia_app`, `lib/core/theme/tokens.dart`): one blue accent, teal-grey
neutrals. Tokens live in `main.css`, light values in `:root`, dark ones in `.dark`.

- `primary` (brand blue) for the one primary action, links and active navigation. `brand-500`
  (`#0c94c8`) is the accent of the logo and the illustration; white text needs `brand-600`, so the
  solid primary button is `brand-600` in both themes and links are `brand-600` on light, `brand-400` on dark.
- `neutral` (stone) for text, borders, secondary and ghost buttons.
- `success`, `warning`, `error`, `info` only for states, always with words next to them.
- Page background `bg-muted`, surfaces `bg-default`, quiet blocks `bg-elevated`.
- Illustration tiles (icon or number in a square) are `bg-primary/10`. There is no second accent.
- Never a color of the scale by hand (`bg-white`, `text-stone-700`): only the semantic classes, they
  follow the theme. The exception is a surface that has to stay white, like the payment QR code.

## Theme

Light and dark. `<html>` gets the class `dark` from a script in `<head>` (`utils/theme.ts`) before
the first paint, so the page never flashes. The rule: the choice made with the switch (kept in
`localStorage`) wins; without a choice the theme follows the clock in Luanda, dark from 18:00 to
06:00. The theme of the system is not asked: a device that is always dark would never see the day
scenes, and "Escuro" in the switch covers those who want dark all day. The switch is `AppThemeMenu`: in the header from `lg`, in the phone
menu, and in the footer.

- The server does not know the theme: its HTML is the same for everyone. A template never branches
  on `useTheme().isDark`; it shows both variants and lets `dark:` classes pick one.
- Every new screen is checked in both themes.

## Illustration

The illustrations are the road scene of the mobile app (mesas, baobabs, the candongueiro, the blue
car), drawn as inline SVG. `scripts/illustrations/parts.mjs` holds the pieces, one file next to it
holds the scenes of a page, and `node scripts/build-illustrations.mjs` writes them to
`app/assets/illustrations/`. Edit the scripts, never the SVG files.

- A page imports its scene with `?raw` and shows it with `UiScene`; the block around it carries the
  class `scene`, which sets the palette (`app/assets/css/scene.css`). Day and night differ only in
  those variables, so a scene follows the theme by itself.
- A new scene is built from the existing pieces first; a new piece takes its colors from the palette.
- Scenes in use: the hero of a landing page (`UiHero`: the candongueiro and the car on the home
  page, the car at a filling station on `/condutores`), the error page (`error.vue`: the road ends at a
  barrier for 404, a broken-down car for anything else), the skyline above the footer (`AppFooter`,
  a pattern, so it crosses any width), the background of the social images.
- An empty state can carry a spot instead of its icon (`UiEmptyState` with `scene`): a small picture
  of a fixed shape with no sky and no frame, an island of ground with its objects. A landscape across
  the card was tried and dropped: on a wide screen it repeats like wallpaper and the objects get
  lost. In use: the search with no trips (a piece of road, a signpost and luggage on the verge) and
  the empty lists of the account, one spot each (`scripts/illustrations/account.mjs`): a roadside
  stop with a bag on the bench for bookings, the car parked under a baobab for the driver's trips,
  two speech-bubble signs for messages, a bell hanging still for notifications. A trip that is
  no longer there (`TripUnavailable`) shows the car driving off from the stop.
- Every help page (`app/pages/[slug].vue`) has a spot of its own next to the title, over the side
  menu on a wide screen: a car under a street lamp for safety, a phone with a lock and a finish flag
  for payments, road signs for the rules, a question sign for the FAQ, a mailbox for contacts.
  `scripts/illustrations/spots.mjs` holds what the spots share (`roadSpot`).
- A city or a route is shown as a postcard (`BoleiasPostcard`): the picture of the city, or the
  picture of the origin and of the destination cut along a slant, with the road and the car over
  both. Two cities with one picture share it; the second picture hides its sun (`scene-no-orb`).
  In use: next to the title of a city page and of a route page (above the title on a phone), on
  the route cards of the home page, so a card and the page it leads to show the same picture, and
  on the tiles of the four cities with the most routes there (the other cities are a list of links).
  The title of a route card is the destination, the origin is a small line above it; on a phone
  the route cards are a strip that scrolls sideways (`BoleiasRouteList` with `withImages`).
- Every city has a picture of its own, one landmark each (`scripts/illustrations/cities.mjs`): the
  Agostinho Neto memorial for Luanda, Cristo Rei for Lubango, the Kalandula falls for Malanje, the
  red acacias for Benguela, the port and the flamingos for Lobito, a welwitschia for Moçâmedes, the
  cathedral ruins for M'banza Kongo, a train of the Benguela railway for Huambo, the statue of
  Silva Porto for Cuito, Ponta do Padrão for Soyo, the Dande river for Caxito, the fort of Quicombo
  for Sumbe, the pier and the fishing boats for Porto Amboim, a homestead and cattle for Ondjiva,
  coffee for Uíge, the clock tower and porcelain roses for N'dalatando. A city that is not drawn
  yet gets the savanna (`utils/landscapes.ts`). The landmark stands near the middle and above the
  strip the road covers: a card on a phone shows a slice about 60 px wide.
- The pictures and the road are parts of one sprite (`landscapes.json`): the page holds
  `UiLandscapeSprite` once with the cities it shows, so its HTML carries only their pictures, and
  every picture points into it (`UiLandscape`). The view box of a picture is one unit wide on
  purpose: it always fills the height of its box and shows as much to both sides as the box has
  room for.
- Inside `<use>` and inside a gradient or a pattern a class of the page does not reach the drawing,
  only inherited variables do: day and night parts of the sprite switch through the
  `--scene-day-opacity` and `--scene-night-opacity` variables, and a block that defines a gradient
  or a pattern carries the class `scene` itself.
- The social images cannot read CSS variables: `og-scene.svg` is written with the day colors put in.
- Trip, booking, payment and admin screens stay without illustrations.

## Shape and space

| Token | Value | Used for |
| --- | --- | --- |
| `rounded-card` | 18px | cards, panels, empty states, modals |
| `rounded-control` | 14px | buttons, inputs, alerts, tab lists |
| `rounded-chip` | 10px | parts inside a control |

No other radius is written by hand; avatars and round icon buttons use `rounded-full`.

Spacing steps: 12px between cards of a list (`space-y-3`), 16px between side-column blocks, 24px
between blocks of a page (`space-y-6`, `mt-6` under the page header), 32-40px page padding. Card
padding comes from the `UCard` defaults (20px, 24px from `sm`).

## Components

- Surfaces are `UCard`. A link that looks like a card uses `.surface-link`.
- Page header: `UiPageHeader` (title, description, action slot). A back link goes above it as a
  `UButton variant="link" color="neutral"` with `i-lucide-arrow-left`.
- Empty and "nothing found" states: `UiEmptyState` with an icon or a scene (see Illustration), a
  title and at most one action.
- Phone fields: `UiPhoneInput` (fixed `+244`, 9 digits grouped by three, a pasted country code is
  dropped). Never a plain `UInput type="tel"`.
- One solid primary button per screen. Others are `soft`, `outline` or `ghost`; destructive actions
  are `color="error"` and always confirmed in a modal.
- Controls are 48px high (`size="lg"`/`xl` defaults in `app.config.ts`), so they are comfortable on
  phones without per-screen sizing. A one-row textarea and an icon-only button have the same height
  (the button is square), so a field with a button next to it lines up without local classes.
- Lists inside a card: `divide-y divide-default`, rows `py-3`.
- Icons: Lucide only, 16px in text, 20px in navigation, 24px in illustration tiles.

## Responsive

Mobile first. Breakpoints in use: `sm` (640px) for two-column details, `md` (768px) for the header
navigation, `lg` (1024px) for side columns and the section navigation. Every screen is checked at
375px and 1280px; no horizontal page scroll at 320px.

## Checklist for a new screen

1. Root is `UiPage` (or the intro band plus `UiPage`); no width classes on it.
2. `UiPageHeader` with one `h1`; sections use `.section-title`, cards `.card-title`.
3. Side context goes to `UiSplit`; a form gets `.measure-form`.
4. Radii and colors only from the tokens above.
5. Empty, loading (`USkeleton`) and error (`UAlert`) states exist.
6. Checked at 375px and 1280px.
