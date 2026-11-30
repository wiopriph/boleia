import type { Place } from '~/composables/usePlaces';
import type { TripRow } from '~/composables/useSearch';
import type { Views } from '~~/types/rpc';


export type RouteStat = Views<'route_stats'>;
export type RouteCity = Pick<Place, 'slug' | 'name' | 'province'>;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TRIPS_LIMIT = 10;

// busiest first, then by the name of the other end of the route, the capital on top
function sortRoutes(routes: RouteStat[], otherEnd: 'origin' | 'destination'): RouteStat[] {
  const sorted = [...routes].sort((first, second) => (second.trips_upcoming ?? 0) - (first.trips_upcoming ?? 0) ||
    first[`${otherEnd}_name`].localeCompare(second[`${otherEnd}_name`], 'pt'));

  return capitalFirst(sorted, route => route[`${otherEnd}_slug`]);
}

// Data of the SEO pages /boleias/<origem>/<destino> and /boleias/<origem> (spec section 12).
// Each page loads in one round of parallel queries: on the server every extra round is another trip to the database.
export function useRoutePages() {
  const db = useDb();

  async function fetchUpcomingTrips(originSlug: string, destinationSlug?: string): Promise<TripRow[]> {
    let query = db.from('trips_public')
      .select('*')
      .eq('origin_slug', originSlug)
      .gt('departure_at', new Date().toISOString());

    if (destinationSlug) {
      query = query.eq('destination_slug', destinationSlug);
    }

    const { data } = await query
      .order('departure_at')
      .order('id')
      .limit(TRIPS_LIMIT);

    return data ?? [];
  }

  async function fetchRoutePage(originSlug: string, destinationSlug: string) {
    if (!SLUG_PATTERN.test(originSlug) || !SLUG_PATTERN.test(destinationSlug)) {
      return null;
    }

    // every route from the origin (the page lists them) and the way back
    const [{ data }, trips] = await Promise.all([
      db.from('route_stats')
        .select('*')
        .or(`origin_slug.eq.${originSlug},and(origin_slug.eq.${destinationSlug},destination_slug.eq.${originSlug})`),
      fetchUpcomingTrips(originSlug, destinationSlug),
    ]);

    const routes = data ?? [];
    const stat = routes.find(route => route.origin_slug === originSlug && route.destination_slug === destinationSlug);

    if (!stat) {
      return null;
    }

    return {
      stat,
      trips,
      reverse: routes.find(route => route.origin_slug === destinationSlug && route.destination_slug === originSlug) ?? null,
      otherRoutes: sortRoutes(routes.filter(route => route.origin_slug === originSlug && route.destination_slug !== destinationSlug), 'destination'),
    };
  }

  async function fetchCityPage(slug: string) {
    if (!SLUG_PATTERN.test(slug)) {
      return null;
    }

    const [{ data: city }, { data }, trips] = await Promise.all([
      db.from('places')
        .select('slug, name, province')
        .eq('slug', slug)
        .eq('is_active', true)
        .neq('kind', 'landmark')
        .maybeSingle(),
      db.from('route_stats')
        .select('*')
        .or(`origin_slug.eq.${slug},destination_slug.eq.${slug}`),
      fetchUpcomingTrips(slug),
    ]);

    if (!city) {
      return null;
    }

    const routes = data ?? [];

    return {
      city: city satisfies RouteCity,
      trips,
      routesFrom: sortRoutes(routes.filter(route => route.origin_slug === slug), 'destination'),
      routesTo: sortRoutes(routes.filter(route => route.destination_slug === slug), 'origin'),
    };
  }

  // Asked only when the address matched no page. Other spellings of a place ("namibe" for Moçâmedes,
  // "Luanda/Kuito") and the old one-segment address of a route ("luanda-benguela") lead to the page
  // of the slugs. Returns the path to redirect to, or null when the address matches nothing.
  async function resolveAliasPath(originSegment: string, destinationSegment?: string): Promise<string | null> {
    const origin = originSegment.toLowerCase();
    const destination = destinationSegment?.toLowerCase();

    if (!SLUG_PATTERN.test(origin) || (destination !== undefined && !SLUG_PATTERN.test(destination))) {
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

    const candidates: [string | undefined, string | undefined][] = [];

    if (destination !== undefined) {
      candidates.push([slugByAlias.get(origin), slugByAlias.get(destination)]);
    } else {
      const city = slugByAlias.get(origin);

      if (city) {
        return city === originSegment ? null : routePath(city);
      }

      // place slugs contain hyphens ("porto-amboim"), so every hyphen of the old address is a possible split point
      const parts = origin.split('-');

      for (let index = 1; index < parts.length; index += 1) {
        candidates.push([slugByAlias.get(parts.slice(0, index).join('-')), slugByAlias.get(parts.slice(index).join('-'))]);
      }
    }

    const filters = candidates
      .filter(([originSlug, destinationSlug]) => originSlug && destinationSlug && (originSlug !== originSegment || destinationSlug !== destinationSegment))
      .map(([originSlug, destinationSlug]) => `and(origin_slug.eq.${originSlug},destination_slug.eq.${destinationSlug})`);

    if (!filters.length) {
      return null;
    }

    const { data: existing } = await db.from('route_stats')
      .select('origin_slug, destination_slug')
      .or(filters.join(','))
      .limit(1)
      .maybeSingle();

    return existing ? routePath(existing.origin_slug, existing.destination_slug) : null;
  }

  return { fetchRoutePage, fetchCityPage, resolveAliasPath };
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
