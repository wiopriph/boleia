// Which landscape (scripts/illustrations/landscapes.mjs) stands for a city. Decoration only: a city
// that is not listed gets the savanna, the scene of the rest of the site.
export type Landscape = 'coast' | 'plateau' | 'serra' | 'desert' | 'savanna' | 'forest';

const CITY_LANDSCAPES: Record<string, Landscape> = {
  'luanda': 'coast',
  'benguela': 'coast',
  'lobito': 'coast',
  'sumbe': 'coast',
  'porto-amboim': 'coast',
  'soyo': 'coast',
  'huambo': 'plateau',
  'cuito': 'plateau',
  'malanje': 'plateau',
  'lubango': 'serra',
  'mocamedes': 'desert',
  'ondjiva': 'savanna',
  'caxito': 'savanna',
  'uige': 'forest',
  'mbanza-kongo': 'forest',
  'ndalatando': 'forest',
};

export function landscapeOf(citySlug: string): Landscape {
  return CITY_LANDSCAPES[citySlug] ?? 'savanna';
}
