// The pictures of the route cards and of the city and route pages: every city with a landmark of its
// own (cities.mjs) and the savanna for a city that has none. They are the parts of one sprite; a
// card shows one with <use>, so a picture is in the page once however many cards repeat it, and the
// page puts into the sprite only the pictures it shows. Day and night go through opacity variables,
// not classes: inside <use> only inherited properties are sure to arrive.
import { CITIES } from './cities.mjs';
import { LEFT, NAME, RIGHT, ROAD_SCALE, SPAN, TOP, byNight, sky } from './landscape-kit.mjs';
import { ROAD_BOTTOM, baobab, baobabSymbol, beam, car, rect, ridge, road } from './parts.mjs';


// the picture of a city that has none of its own: the scene of the rest of the site
function savanna() {
  return sky(22, -70, [[50, -100, 0.9], [84, -88, 0.7], [-40, -96, 0.8], [130, -98, 0.8], [210, -86, 0.7]]) +
    ridge([[-100, -40], [0, -35], [90, -41], [190, -36]], SPAN, 0, 'hills') +
    baobab(NAME, -44, -31, 24, 'tree-far', 'tree-far') + baobab(NAME, 150, -31, 28, 'tree-far', 'tree-far') +
    rect(LEFT, -32, RIGHT, 0, 'shrub') +
    ridge([[-80, -16], [10, -10], [100, -15], [200, -9]], SPAN, 0, 'ground') +
    baobab(NAME, 60, -20, 66, 'trunk', 'crown') + baobab(NAME, -150, -24, 50, 'trunk', 'crown', true) + baobab(NAME, 242, -22, 44, 'trunk', 'crown', true);
}

const LANDSCAPES = { savanna };

// The road of a route (BoleiasPostcard): it lies over the landscapes of the two cities and the car
// drives from one to the other. Drawn around the middle of the picture, x = 0.
function journeyRoad() {
  const carX = -59;
  const headlights = byNight(beam(NAME, carX + 117, -22).replace(' class="scene-night"', ''));

  return `<g transform="translate(0 ${-ROAD_BOTTOM * ROAD_SCALE}) scale(${ROAD_SCALE})">${road(-1200, 1200)}${headlights}${car(NAME, carX)}</g>`;
}

// What UiLandscapeSprite builds the sprite of a page from: the shared definitions, the pictures by
// name (a region or the slug of a city) and the road.
export function landscapeParts() {
  const skyGradient = `<linearGradient id="${NAME}-sky" gradientUnits="userSpaceOnUse" x1="0" y1="${TOP}" x2="0" y2="-30"><stop offset="0" style="stop-color:var(--scene-sky-top)"/><stop offset="1" style="stop-color:var(--scene-sky-horizon)"/></linearGradient>`;
  // crescent: the disc minus an offset disc
  const moon = `<g id="${NAME}-moon"><mask id="${NAME}-crescent"><circle r="8" fill="#fff"/><circle cx="3.4" cy="-2.4" r="6.9" fill="#000"/></mask><circle r="8" mask="url(#${NAME}-crescent)" style="fill:var(--scene-orb)"/></g>`;
  const pictures = Object.fromEntries(Object.entries({ ...LANDSCAPES, ...CITIES }).map(([name, draw]) => [name, `<g id="${NAME}-${name}">${draw()}</g>`]));

  return {
    defs: skyGradient + moon + baobabSymbol(NAME),
    pictures,
    road: `<g id="${NAME}-road">${journeyRoad()}</g>`,
  };
}
