// What to do with an address under /boleias that is not a page. Other spellings of a place
// ("namibe" for Moçâmedes, "Luanda/Kuito") and the old one-segment address of a route
// ("luanda-benguela") answer 301 to the page of the slugs, everything else 404.
export function usePlaceAliases() {
  const db = useDb();
  const nuxtApp = useNuxtApp();

  async function fetchSlugByAlias(): Promise<Map<string, string>> {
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

    return slugByAlias;
  }

  // place slugs contain hyphens ("porto-amboim"), so every hyphen of the old address is a possible split point
  function splitPairs(segment: string): [string, string][] {
    const parts = segment.split('-');

    return parts.slice(1).map((_, index) => [parts.slice(0, index + 1).join('-'), parts.slice(index + 1).join('-')]);
  }

  async function resolveRedirect(originSegment: string, destinationSegment?: string): Promise<string | null> {
    const origin = originSegment.toLowerCase();
    const destination = destinationSegment?.toLowerCase();

    if (!isPlaceSlug(origin) || (destination !== undefined && !isPlaceSlug(destination))) {
      return null;
    }

    const slugByAlias = await fetchSlugByAlias();
    const city = destination === undefined ? slugByAlias.get(origin) : undefined;

    if (city) {
      return city === originSegment ? null : cityPath(city);
    }

    const pairs = destination === undefined ? splitPairs(origin) : [[origin, destination] as const];

    const filters = pairs.flatMap(([originAlias, destinationAlias]) => {
      const originSlug = slugByAlias.get(originAlias);
      const destinationSlug = slugByAlias.get(destinationAlias);
      // the address itself is never an answer: it has just failed to open
      const isSameAddress = originSlug === originSegment && destinationSlug === destinationSegment;

      return originSlug && destinationSlug && !isSameAddress ? [`and(origin_slug.eq.${originSlug},destination_slug.eq.${destinationSlug})`] : [];
    });

    if (!filters.length) {
      return null;
    }

    const { data: route } = await db.from('route_stats')
      .select('origin_slug, destination_slug')
      .or(filters.join(','))
      .limit(1)
      .maybeSingle();

    return route ? routePath(route.origin_slug, route.destination_slug) : null;
  }

  async function redirectOrNotFound(originSegment: string, destinationSegment?: string): Promise<void> {
    const path = await resolveRedirect(originSegment, destinationSegment);

    if (!path) {
      throw createError({ statusCode: 404, fatal: true });
    }

    // the await above has dropped the Nuxt instance that navigateTo needs
    await nuxtApp.runWithContext(() => navigateTo(path, { redirectCode: 301 }));
  }

  return { redirectOrNotFound };
}
