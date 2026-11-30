// Place names that take an article in Portuguese ("do Huambo", "da Gabela"); the rest go without.
const PLACE_ARTICLES: Record<string, 'o' | 'a'> = {
  'huambo': 'o',
  'lubango': 'o',
  'lobito': 'o',
  'uige': 'o',
  'dondo': 'o',
  'soyo': 'o',
  'cuito': 'o',
  'sumbe': 'o',
  'dundo': 'o',
  'luena': 'o',
  'kilamba': 'o',
  'caxito': 'o',
  'waku-kungo': 'o',
  'gabela': 'a',
  'catumbela': 'a',
  'caala': 'a',
  'chibia': 'a',
};

const CONTRACTIONS = {
  de: { o: 'do', a: 'da' },
  para: { o: 'para o', a: 'para a' },
} as const;

export function placeWith(preposition: keyof typeof CONTRACTIONS, slug: string, name: string): string {
  const article = PLACE_ARTICLES[slug];

  return `${article ? CONTRACTIONS[preposition][article] : preposition} ${name}`;
}

export function routeTitle(route: { origin_slug: string, origin_name: string, destination_slug: string, destination_name: string }): string {
  return `${placeWith('de', route.origin_slug, route.origin_name)} ${placeWith('para', route.destination_slug, route.destination_name)}`;
}

// most trips start or end in the capital: it leads every list of cities
export const CAPITAL_SLUG = 'luanda';

export function capitalFirst<Item>(items: Item[], slugOf: (item: Item) => string): Item[] {
  return [...items.filter(item => slugOf(item) === CAPITAL_SLUG), ...items.filter(item => slugOf(item) !== CAPITAL_SLUG)];
}

const PLACE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// a segment of the address goes into a PostgREST filter string as is: anything else is turned away before a query
export function isPlaceSlug(value: string): boolean {
  return PLACE_SLUG_PATTERN.test(value);
}

// "desde 8 000 Kz", or nothing: the lowest price says something only while the route has trips to book
export function routePriceFrom(route: { trips_upcoming: number | null, min_price_kz: number | null }): string {
  return route.trips_upcoming && route.min_price_kz ? `desde ${formatKz(route.min_price_kz)}` : '';
}
