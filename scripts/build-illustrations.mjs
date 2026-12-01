// Writes the illustrations of the site to app/assets/illustrations/. Edit the scenes in
// scripts/illustrations/, never the SVG files. Run: node scripts/build-illustrations.mjs
import { readFileSync, writeFileSync } from 'node:fs';

import { bookingsSpot, messagesSpot, notificationsSpot, tripsSpot } from './illustrations/account.mjs';
import { fuelStationScene } from './illustrations/drivers.mjs';
import { emptyRoadScene, tripGoneScene } from './illustrations/empty.mjs';
import { brokenScene, notFoundScene } from './illustrations/errors.mjs';
import { footerSkyline } from './illustrations/footer.mjs';
import { contactsSpot, faqSpot, paymentsSpot, rulesSpot, safetySpot } from './illustrations/help.mjs';
import { heroScene } from './illustrations/hero.mjs';
import { landscapeParts } from './illustrations/landscapes.mjs';
import { ogScene } from './illustrations/og.mjs';


const SCENES = {
  'hero-scene': heroScene,
  'error-not-found': notFoundScene,
  'error-broken': brokenScene,
  'drivers-fuel': fuelStationScene,
  'empty-road': emptyRoadScene,
  'trip-gone': tripGoneScene,
  'account-bookings': bookingsSpot,
  'account-trips': tripsSpot,
  'account-messages': messagesSpot,
  'account-notifications': notificationsSpot,
  'help-safety': safetySpot,
  'help-payments': paymentsSpot,
  'help-rules': rulesSpot,
  'help-faq': faqSpot,
  'help-contacts': contactsSpot,
  'footer-skyline': footerSkyline,
  'og-scene': () => withDayPalette(ogScene()),
};

// the day values of the palette, from the first block of scene.css
function dayPalette() {
  const styles = readFileSync(new URL('../app/assets/css/scene.css', import.meta.url), 'utf8');
  const block = styles.slice(styles.indexOf('.scene {'), styles.indexOf('}', styles.indexOf('.scene {')));

  return Object.fromEntries([...block.matchAll(/--scene-([a-z-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
}

// A scene for a renderer without CSS: night parts dropped, variables replaced by the day colors,
// every <use> of the baobab replaced by a copy of it in its own colors.
function withDayPalette(svg) {
  const palette = dayPalette();
  const legacyColor = value => value.replace(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/, 'rgba($1,$2,$3,$4)');
  const [baobabSymbol, baobabId, baobabMarkup] = svg.match(/<g id="([a-z]+-baobab)">(.*?)<\/g>/);
  const result = svg
    .replace(baobabSymbol, '')
    .replace(/<g class="scene-night"[^>]*>.*?<\/g>/g, '')
    .replace(/<(?:circle|path) class="scene-night"[^>]*\/>/g, '')
    .replaceAll(' class="scene-day"', '')
    .replace(/var\(--scene-([a-z-]+)\)/g, (match, name) => legacyColor(palette[name]))
    .replace(new RegExp(`<use href="#${baobabId}" transform="([^"]+)" style="--wood:([^;]+);--leaf:([^"]+)"/>`, 'g'), (match, transform, wood, leaf) => `<g transform="${transform}">${baobabMarkup.replaceAll('var(--wood)', wood).replaceAll('var(--leaf)', leaf)}</g>`);

  if (result.includes('var(') || result.includes('<use')) {
    throw new Error('og-scene.svg still depends on CSS variables');
  }

  return result;
}

for (const [name, build] of Object.entries(SCENES)) {
  const svg = build();

  writeFileSync(new URL(`../app/assets/illustrations/${name}.svg`, import.meta.url), svg);
  console.log(`${name}.svg: ${svg.length} bytes`);
}

const parts = landscapeParts();

writeFileSync(new URL('../app/assets/illustrations/landscapes.json', import.meta.url), `${JSON.stringify(parts)}\n`);
console.log(`landscapes.json: ${Object.entries(parts.pictures).map(([name, markup]) => `${name} ${markup.length}`).join(', ')}`);
