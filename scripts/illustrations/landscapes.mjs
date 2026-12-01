// The pictures of the route cards and of the city and route pages: the landscapes of the regions of
// Angola here, the cities with a landmark of their own in cities.mjs. They live in one sprite and a
// card shows one with <use>, so a picture is in the page once however many cards repeat it; the page
// puts into the sprite only the pictures it shows. Day and night go through opacity variables, not
// classes: inside <use> only inherited properties are sure to arrive.
import { CITIES } from './cities.mjs';
import { LEFT, NAME, RIGHT, ROAD_SCALE, SPAN, TOP, byNight, canopyRow, palm, roundTree, sky } from './landscape-kit.mjs';
import { ROAD_BOTTOM, baobab, baobabSymbol, beam, car, circle, extentOf, hills, mesas, path, rect, ridge, road, stroke } from './parts.mjs';


function coast() {
  const shore = `M${LEFT} -34C-120 -40 -40 -34 14 -24C50 -17 84 -12 130 -12C190 -12 250 -6 ${RIGHT} -4`;
  const ripples = [[58, 72, -45], [28, 38, -39], [88, 104, -36], [150, 166, -42], [-30, -14, -46], [210, 224, -34]]
    .map(([from, to, lineY]) => `M${from} ${lineY}H${to}`)
    .join('');
  const boat = path('M60 -52H74L71.5 -48.5H62.5Z', 'trim') + path('M67.5 -53.5V-67L74 -53.5Z', 'van-white') + path('M66.3 -53.5V-63L61.5 -53.5Z', 'van-white');

  return sky(66, -90, [[10, -98, 0.9], [44, -94, 0.7], [88, -74, 0.8], [-60, -90, 0.8], [170, -96, 0.9], [230, -80, 0.7]]) +
    path(`M96 -52C130 -52 150 -66 190 -64C230 -62 260 -70 ${RIGHT} -68V-52Z`, 'mesa') +
    rect(LEFT, -52, RIGHT, 0, 'sea') +
    stroke(ripples, 'foam', 1.2) +
    boat +
    path(`${shore}V0H${LEFT}Z`, 'ground') +
    stroke(shore, 'foam', 1.6) +
    path(`M${LEFT} 0V-14C-100 -18 -20 -10 40 -6C80 -3 110 0 130 0Z`, 'ground-near') +
    palm(20, -19, 48, 8) + palm(-72, -28, 40, -6) + palm(-150, -31, 44, 7) + palm(204, -7, 36, 6);
}

function plateau() {
  const far = extentOf([-1, 0, 1]);

  return sky(74, -92, [[8, -100, 0.9], [40, -94, 0.7], [-70, -98, 0.8], [150, -100, 0.9], [220, -92, 0.7]]) +
    `<g transform="translate(-104 -20) scale(0.5)">${mesas(far, 0)}${hills(far, 0)}</g>` +
    ridge([[-120, -20], [-40, -27], [40, -21], [120, -28], [200, -22]], SPAN, 0, 'hills-near') +
    ridge([[-110, -9], [-20, -13], [70, -7], [160, -12], [240, -8]], SPAN, 0, 'shrub') +
    roundTree(16, -22, 16) + roundTree(27, -21, 11) + roundTree(74, -24, 13) + roundTree(-84, -24, 14) + roundTree(152, -25, 15) + roundTree(238, -22, 12);
}

function serra() {
  return sky(18, -90, [[40, -102, 0.9], [70, -98, 0.7], [-50, -96, 0.8], [-120, -84, 0.7], [200, -104, 0.9]]) +
    path(`M${LEFT} -50C-120 -62 -60 -58 0 -66C40 -72 90 -96 140 -98C200 -100 250 -84 ${RIGHT} -80V0H${LEFT}Z`, 'mesa') +
    path(`M${LEFT} -30C-100 -34 -30 -40 10 -52C40 -62 70 -84 110 -88C160 -92 230 -70 ${RIGHT} -64V0H${LEFT}Z`, 'hills') +
    // the road climbs the escarpment in hairpins
    stroke('M97 -82L64 -70L92 -59L46 -49L84 -38L34 -28L70 -17', 'track', 2.6) +
    ridge([[-100, -14], [-20, -20], [50, -14], [130, -19], [220, -13]], SPAN, 0, 'hills-near') +
    roundTree(10, -17, 12) + roundTree(86, -15, 10) + roundTree(-60, -18, 13) + roundTree(170, -16, 12);
}

function desert() {
  const flatTop = (left, right, top) => `M${left - 10} -44L${left} ${top + 2}Q${left + 1} ${top} ${left + 4} ${top}H${right - 4}Q${right - 1} ${top} ${right} ${top + 2}L${right + 10} -44Z`;
  const plant = centerX => path(`M${centerX} -11C${centerX - 8} -17 ${centerX - 19} -15 ${centerX - 23} -8C${centerX - 15} -11 ${centerX - 7} -10 ${centerX} -8ZM${centerX} -11C${centerX + 8} -17 ${centerX + 19} -15 ${centerX + 23} -8C${centerX + 15} -11 ${centerX + 7} -10 ${centerX} -8Z`, 'crown') +
    circle(centerX, -9.5, 2.4, 'trunk');

  return sky(66, -80, [[12, -100, 0.9], [36, -86, 0.7], [90, -98, 0.8], [-80, -92, 0.8], [180, -90, 0.9]]) +
    path(flatTop(140, 196, -60) + flatTop(-112, -66, -56), 'mesa') +
    ridge([[-140, -48], [-80, -38], [-10, -50], [50, -36], [110, -46], [180, -38], [240, -48]], SPAN, 0, 'dune') +
    ridge([[-130, -30], [-50, -20], [30, -32], [100, -18], [170, -28], [250, -18]], SPAN, 0, 'ground') +
    ridge([[-100, -6], [-20, -14], [60, -6], [140, -13], [220, -5]], SPAN, 0, 'ground-near') +
    plant(34) + plant(168) + plant(-96);
}

function savanna() {
  return sky(22, -70, [[50, -100, 0.9], [84, -88, 0.7], [-40, -96, 0.8], [130, -98, 0.8], [210, -86, 0.7]]) +
    ridge([[-100, -40], [0, -35], [90, -41], [190, -36]], SPAN, 0, 'hills') +
    baobab(NAME, -44, -31, 24, 'tree-far', 'tree-far') + baobab(NAME, 150, -31, 28, 'tree-far', 'tree-far') +
    rect(LEFT, -32, RIGHT, 0, 'shrub') +
    ridge([[-80, -16], [10, -10], [100, -15], [200, -9]], SPAN, 0, 'ground') +
    baobab(NAME, 60, -20, 66, 'trunk', 'crown') + baobab(NAME, -150, -24, 50, 'trunk', 'crown', true) + baobab(NAME, 242, -22, 44, 'trunk', 'crown', true);
}

function forest() {
  const midRidge = [[LEFT, -46], [-110, -56], [-30, -44], [50, -58], [130, -46], [210, -58], [RIGHT, -48]];
  const nearRidge = [[LEFT, -24], [-90, -32], [0, -22], [80, -34], [160, -24], [240, -32], [RIGHT, -26]];

  return sky(74, -94, [[14, -102, 0.9], [44, -96, 0.7], [-60, -100, 0.8], [160, -102, 0.8]]) +
    ridge([[-120, -78], [-40, -64], [30, -80], [110, -66], [190, -80]], SPAN, 0, 'mesa') +
    ridge(midRidge.slice(1, -1), SPAN, 0, 'hills') +
    canopyRow(midRidge, 11, 5, 'crown') +
    ridge(nearRidge.slice(1, -1), SPAN, 0, 'forest') +
    canopyRow(nearRidge, 13, 7, 'forest') +
    rect(LEFT, -7, RIGHT, 0, 'hills-near') +
    roundTree(22, -5, 34) + roundTree(40, -4, 24) + roundTree(-70, -5, 30) + roundTree(120, -5, 32) + roundTree(214, -4, 26);
}

const LANDSCAPES = { coast, plateau, serra, desert, savanna, forest };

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
