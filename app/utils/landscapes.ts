// Which picture of the sprite (scripts/illustrations) stands for a city: its own one when a landmark
// of the city is drawn (cities.mjs), else the landscape of its region. Decoration only: a city that
// is in neither list gets the savanna, the scene of the rest of the site.
import sprite from '~/assets/illustrations/landscapes.json';


type Region = 'coast' | 'plateau' | 'serra' | 'desert' | 'savanna' | 'forest';

const CITY_REGIONS: Record<string, Region> = {
  'sumbe': 'coast',
  'porto-amboim': 'coast',
  'ondjiva': 'savanna',
  'uige': 'forest',
  'ndalatando': 'forest',
};

export function landscapeOf(citySlug: string): string {
  return Object.hasOwn(sprite.pictures, citySlug) ? citySlug : CITY_REGIONS[citySlug] ?? 'savanna';
}
