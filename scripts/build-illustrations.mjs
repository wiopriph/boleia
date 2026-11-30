// Writes the illustrations of the site to app/assets/illustrations/. Edit the scenes in
// scripts/illustrations/, never the SVG files. Run: node scripts/build-illustrations.mjs
import { writeFileSync } from 'node:fs';

import { brokenScene, notFoundScene } from './illustrations/errors.mjs';
import { footerSkyline } from './illustrations/footer.mjs';
import { heroScene } from './illustrations/hero.mjs';
import { landscapeSprite } from './illustrations/landscapes.mjs';


const SCENES = {
  'hero-scene': heroScene,
  'error-not-found': notFoundScene,
  'error-broken': brokenScene,
  'landscapes': landscapeSprite,
  'footer-skyline': footerSkyline,
};

for (const [name, build] of Object.entries(SCENES)) {
  const svg = build();

  writeFileSync(new URL(`../app/assets/illustrations/${name}.svg`, import.meta.url), svg);
  console.log(`${name}.svg: ${svg.length} bytes`);
}
