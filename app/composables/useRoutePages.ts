import type { Place } from '~/composables/usePlaces';
import type { TripRow } from '~/composables/useSearch';
import type { Views } from '~~/types/rpc';


export type RouteStat = Views<'route_stats'>;
export type RouteCity = Pick<Place, 'slug' | 'name' | 'province'>;

export type RoutePage =
  { kind: 'route', stat: RouteStat, trips: TripRow[], reverse: RouteStat | null, otherRoutes: RouteStat[] } |
  { kind: 'city', city: RouteCity, trips: TripRow[], routesFrom: RouteStat[], routesTo: RouteStat[] };

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TRIPS_LIMIT = 10;

// Place slugs contain hyphens ("porto-amboim"), so every hyphen is a possible split point.
function splitPairs(slug: string): [string, string][] {
  const parts = slug.split('-');

  return parts.slice(1).map((_, index) => [parts.slice(0, index + 1).join('-'), parts.slice(index + 1).join('-')]);
}

function pairFilter([origin, destination]: [string, string]): string {
  return `and(origin_slug.eq.${origin},destination_slug.eq.${destination})`;
}

// busiest first, then by the name of the other end of the route, the capital on top
function sortRoutes(routes: RouteStat[], otherEnd: 'origin' | 'destination'): RouteStat[] {
  const sorted = [...routes].sort((first, second) => (second.trips_upcoming ?? 0) - (first.trips_upcoming ?? 0) ||
    first[`${otherEnd}_name`].localeCompare(second[`${otherEnd}_name`], 'pt'));

  return capitalFirst(sorted, route => route[`${otherEnd}_slug`]);
}

// Data of the SEO pages /boleias/<origem>-<destino> and /boleias/<origem> (spec section 12).
export function useRoutePages() {
  const db = useDb();

  async function fetchRoute(slug: string): Promise<RouteStat | null> {
    const candidates = SLUG_PATTERN.test(slug) ? splitPairs(slug).map(pairFilter) : [];

    if (!candidates.length) {
      return null;
    }

    const { data } = await db.from('route_stats')
      .select('*')
      .or(candidates.join(','))
      .limit(1)
      .maybeSingle();

    return data;
  }

  // The whole page in one round of parallel queries: on the server every extra round is another trip to the database.
  async function fetchPage(slug: string): Promise<RoutePage | null> {
    if (!SLUG_PATTERN.test(slug)) {
      return null;
    }

    const pairs = splitPairs(slug);
    const slugs = [...new Set([slug, ...pairs.flat()])].join(',');
    const tripFilters = [`origin_slug.eq.${slug}`, ...pairs.map(pairFilter)];

    const [routesResult, cityResult, tripsResult] = await Promise.all([
      db.from('route_stats')
        .select('*')
        .or(`origin_slug.in.(${slugs}),destination_slug.in.(${slugs})`),
      db.from('places')
        .select('slug, name, province')
        .eq('slug', slug)
        .eq('is_active', true)
        .neq('kind', 'landmark')
        .maybeSingle(),
      db.from('trips_public')
        .select('*')
        .or(tripFilters.join(','))
        .gt('departure_at', new Date().toISOString())
        .order('departure_at')
        .order('id')
        .limit(TRIPS_LIMIT),
    ]);

    const routes = routesResult.data ?? [];
    const trips = tripsResult.data ?? [];
    const stat = routes.find(route => pairs.some(([origin, destination]) => route.origin_slug === origin && route.destination_slug === destination));

    if (stat) {
      return {
        kind: 'route',
        stat,
        trips: trips.filter(trip => trip.origin_slug === stat.origin_slug && trip.destination_slug === stat.destination_slug),
        reverse: routes.find(route => route.origin_slug === stat.destination_slug && route.destination_slug === stat.origin_slug) ?? null,
        otherRoutes: sortRoutes(routes.filter(route => route.origin_slug === stat.origin_slug && route.destination_slug !== stat.destination_slug), 'destination'),
      };
    }

    const city = cityResult.data;

    if (!city) {
      return null;
    }

    return {
      kind: 'city',
      city,
      trips: trips.filter(trip => trip.origin_slug === city.slug),
      routesFrom: sortRoutes(routes.filter(route => route.origin_slug === city.slug), 'destination'),
      routesTo: sortRoutes(routes.filter(route => route.destination_slug === city.slug), 'origin'),
    };
  }

  // Other spellings of a place ("namibe" for Moçâmedes, "Luanda-Kuito") lead to the page of its slug.
  // Returns the path to redirect to, or null when the address matches nothing.
  async function resolveAliasPath(slug: string): Promise<string | null> {
    const normalized = slug.toLowerCase();

    if (!SLUG_PATTERN.test(normalized)) {
      return null;
    }

    const { data } = await db.from('places')
      .select('slug, aliases')
      .eq('is_active', true)
      .neq('kind', 'landmark');

    const slugByAlias = new Map<string, string>();

    for (const place of data ?? []) {
      slugByAlias.set(place.slug, place.slug);

      for (const alias of place.aliases) {
        slugByAlias.set(slugify(alias), place.slug);
      }
    }

    const city = slugByAlias.get(normalized);

    if (city) {
      return city === slug ? null : routePath(city);
    }

    const parts = normalized.split('-');

    for (let index = 1; index < parts.length; index += 1) {
      const origin = slugByAlias.get(parts.slice(0, index).join('-'));
      const destination = slugByAlias.get(parts.slice(index).join('-'));
      const candidate = origin && destination ? `${origin}-${destination}` : null;

      if (candidate && candidate !== slug && await fetchRoute(candidate)) {
        return routePath(origin!, destination);
      }
    }

    return null;
  }

  return { fetchPage, resolveAliasPath };
}

// trips of several days in one list: grouped by Luanda day, like the search results
export function groupTripsByDay(trips: TripRow[]) {
  const groups: { day: string, items: TripRow[] }[] = [];

  for (const trip of trips) {
    const day = toLuandaDateString(trip.departure_at);
    const last = groups.at(-1);

    if (last?.day === day) {
      last.items.push(trip);
    } else {
      groups.push({ day, items: [trip] });
    }
  }

  return groups;
}
