import type { CidadesCollectionItem, RotasCollectionItem } from '@nuxt/content';
import type { Place } from '~/composables/usePlaces';
import type { TripRow } from '~/composables/useSearch';
import type { Views } from '~~/types/rpc';


export type RouteStat = Views<'route_stats'>;

export interface RoutePage {
  stat: RouteStat
  trips: TripRow[]
  reverse: RouteStat | null
  otherRoutes: RouteStat[]
  text: RotasCollectionItem | null
}

export interface CityPage {
  city: Pick<Place, 'slug' | 'name' | 'province'>
  trips: TripRow[]
  routesFrom: RouteStat[]
  routesTo: RouteStat[]
  text: CidadesCollectionItem | null
}

const TRIPS_LIMIT = 10;

// busiest first, then by the name of the other end of the route, the capital on top
function sortRoutes(routes: RouteStat[], otherEnd: 'origin' | 'destination'): RouteStat[] {
  const sorted = [...routes].sort((first, second) => (second.trips_upcoming ?? 0) - (first.trips_upcoming ?? 0) ||
    first[`${otherEnd}_name`].localeCompare(second[`${otherEnd}_name`], 'pt'));

  return capitalFirst(sorted, route => route[`${otherEnd}_slug`]);
}

// Data of the SEO pages /boleias/<origem>/<destino> and /boleias/<origem> (spec section 12).
// A page loads in one round of parallel queries: on the server every extra round is another trip to the database.
// null means the address is not a page; usePlaceAliases then decides between a redirect and 404.
export function useRoutePages() {
  const db = useDb();
  // the search form of both pages needs the list of places: asked for here, it does not cost a round of its own
  const { ensureLoaded: loadPlaces } = usePlaces();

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

  async function fetchRoutePage(originSlug: string, destinationSlug: string): Promise<RoutePage | null> {
    if (!isPlaceSlug(originSlug) || !isPlaceSlug(destinationSlug)) {
      return null;
    }

    // every route from the origin (the page lists them) and the way back
    const [{ data }, trips, text] = await Promise.all([
      db.from('route_stats')
        .select('*')
        .or(`origin_slug.eq.${originSlug},and(origin_slug.eq.${destinationSlug},destination_slug.eq.${originSlug})`),
      fetchUpcomingTrips(originSlug, destinationSlug),
      queryCollection('rotas').path(routePath(originSlug, destinationSlug))
        .first(),
      loadPlaces(),
    ]);

    const routes = data ?? [];
    const stat = routes.find(route => route.origin_slug === originSlug && route.destination_slug === destinationSlug);

    if (!stat) {
      return null;
    }

    return {
      stat,
      trips,
      text,
      reverse: routes.find(route => route.origin_slug === destinationSlug && route.destination_slug === originSlug) ?? null,
      otherRoutes: sortRoutes(routes.filter(route => route.origin_slug === originSlug && route.destination_slug !== destinationSlug), 'destination'),
    };
  }

  async function fetchCityPage(slug: string): Promise<CityPage | null> {
    if (!isPlaceSlug(slug)) {
      return null;
    }

    const [{ data: city }, { data }, trips, text] = await Promise.all([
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
      queryCollection('cidades').path(cityPath(slug))
        .first(),
      loadPlaces(),
    ]);

    if (!city) {
      return null;
    }

    const routes = data ?? [];

    return {
      city,
      trips,
      text,
      routesFrom: sortRoutes(routes.filter(route => route.origin_slug === slug), 'destination'),
      routesTo: sortRoutes(routes.filter(route => route.destination_slug === slug), 'origin'),
    };
  }

  return { fetchRoutePage, fetchCityPage };
}
