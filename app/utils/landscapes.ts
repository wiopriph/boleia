// Which picture of the sprite (scripts/illustrations) stands for a city: its own one when a landmark
// of the city is drawn (cities.mjs), else the savanna, the scene of the rest of the site.
import sprite from '~/assets/illustrations/landscapes.json';


export function landscapeOf(citySlug: string): string {
  return Object.hasOwn(sprite.pictures, citySlug) ? citySlug : 'savanna';
}
