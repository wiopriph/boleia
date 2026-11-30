// Parts of the Boleia illustrations: the mobile app's road scene (boleia_app,
// lib/ui/illustrations/hero_illustration.dart) taken apart, so that every scene is built from the
// same pieces. Units are the painter's: x from the left of a 393-wide scene, y down from the road
// baseline. Colors are the variables of app/assets/css/scene.css. Ids start with the scene's name,
// so two scenes can share a page.

export const SCENE_WIDTH = 393;
export const SKYLINE = 128;
export const ROAD_TOP = -20;
export const ROAD_BOTTOM = 8;

// the landscape repeats to both sides so that a scene fills any screen width
const TILE_WIDTH = 520;
const TILE_MIRROR_AXIS = 400;
const TILE_START = -60;
const TILE_END = 460;
const DASH_STEP = 24;

// (x, height as a fraction of the skyline, corner radius)
const MESA_RIDGE = [
  [-60, 0.50, 20], [2, 0.56, 10], [22, 0.93, 6], [40, 1.00, 10], [138, 1.00, 10], [156, 0.93, 6], [178, 0.67, 12], [208, 0.58, 16],
  [238, 0.61, 14], [258, 0.77, 6], [273, 0.83, 9], [336, 0.83, 9], [352, 0.76, 6], [376, 0.57, 12], [460, 0.50, 20],
];
// (x, height as a fraction of the skyline)
const HILL_RIDGE = [[-60, 0.40], [30, 0.50], [120, 0.37], [205, 0.46], [300, 0.35], [400, 0.45], [460, 0.40]];
const VERGE_RIDGE = [[-60, -30], [40, -40], [150, -29], [250, -37], [360, -28], [460, -33]];
const FOREGROUND_RIDGE = [[-60, 52], [40, 44], [140, 60], [250, 46], [350, 62], [460, 48]];
// (x, y of the ground line, size)
const SHRUBS = [[30, 24, 1], [178, 20, 0.8], [312, 27, 1.1]];
// (x, y, height, is mirrored)
const NEAR_BAOBABS = [[22, -36, 70, true], [358, -27, 100, false]];
const FAR_BAOBAB = [300, -0.35 * SKYLINE + 2, 26];

export function num(value) {
  return String(Math.round(value * 100) / 100);
}

export function paint(name) {
  return `style="fill:var(--scene-${name})"`;
}

export function rect(left, top, right, bottom, color, radius = 0) {
  const corner = radius ? ` rx="${num(radius)}"` : '';

  return `<rect x="${num(left)}" y="${num(top)}" width="${num(right - left)}" height="${num(bottom - top)}"${corner} ${paint(color)}/>`;
}

export function circle(centerX, centerY, radius, color) {
  return `<circle cx="${num(centerX)}" cy="${num(centerY)}" r="${num(radius)}" ${paint(color)}/>`;
}

export function path(data, color) {
  return `<path d="${data}" ${paint(color)}/>`;
}

export function stroke(data, color, width) {
  return `<path d="${data}" style="fill:none;stroke:var(--scene-${color});stroke-width:${width};stroke-linecap:round;stroke-linejoin:round"/>`;
}

// a light shape with a dark outline: sign boards and the like
export function outlined(data, fill, line, width = 1.4) {
  return `<path d="${data}" style="fill:var(--scene-${fill});stroke:var(--scene-${line});stroke-width:${width};stroke-linejoin:round"/>`;
}

// closed polygon with each corner rounded by its own radius
export function roundedPolygon(points, radii) {
  let data = '';

  points.forEach((current, index) => {
    const previous = points[(index - 1 + points.length) % points.length];
    const next = points[(index + 1) % points.length];
    const before = Math.hypot(current[0] - previous[0], current[1] - previous[1]);
    const after = Math.hypot(next[0] - current[0], next[1] - current[1]);
    const radius = Math.min(radii[index], Math.min(before, after) / 2);
    const start = before === 0 ? current : [current[0] + (previous[0] - current[0]) * radius / before, current[1] + (previous[1] - current[1]) * radius / before];
    const end = after === 0 ? current : [current[0] + (next[0] - current[0]) * radius / after, current[1] + (next[1] - current[1]) * radius / after];

    data += `${index === 0 ? 'M' : 'L'}${num(start[0])} ${num(start[1])}Q${num(current[0])} ${num(current[1])} ${num(end[0])} ${num(end[1])}`;
  });

  return `${data}Z`;
}

function roundedRectPath(left, top, right, bottom, radius) {
  return roundedPolygon([[left, top], [right, top], [right, bottom], [left, bottom]], [radius, radius, radius, radius]);
}

// Catmull-Rom spline through the points, as cubic segments after the first point
export function spline(points) {
  let data = '';

  for (let index = 0; index < points.length - 1; index += 1) {
    const before = points[Math.max(index - 1, 0)];
    const from = points[index];
    const to = points[index + 1];
    const after = points[Math.min(index + 2, points.length - 1)];

    data += `C${num(from[0] + (to[0] - before[0]) / 6)} ${num(from[1] + (to[1] - before[1]) / 6)} ${num(to[0] - (after[0] - from[0]) / 6)} ${num(to[1] - (after[1] - from[1]) / 6)} ${num(to[0])} ${num(to[1])}`;
  }

  return data;
}

// every second tile is mirrored: neighbours meet at the same point and the repeat is harder to see
export function tileX(tile, positionX) {
  return (tile % 2 === 0 ? positionX : TILE_MIRROR_AXIS - positionX) + tile * TILE_WIDTH;
}

function tiled(entries, tiles) {
  const result = [];

  for (const tile of tiles) {
    const placed = entries.map(([positionX, ...rest]) => [tileX(tile, positionX), ...rest]);

    for (const entry of tile % 2 === 0 ? placed : placed.reverse()) {
      if (!result.length || entry[0] > result.at(-1)[0]) {
        result.push(entry);
      }
    }
  }

  return result;
}

// what a scene covers: the tiles of the landscape and its edges, the left one on a road dash
export function extentOf(tiles) {
  return {
    tiles,
    left: Math.floor((TILE_START + tiles[0] * TILE_WIDTH - 4) / DASH_STEP) * DASH_STEP,
    right: TILE_END + tiles.at(-1) * TILE_WIDTH + 12,
  };
}

// smooth ridge through the points, filled down to the floor
export function ridge(points, extent, floor, color) {
  const line = [[extent.left, points[0][1]], ...points, [extent.right, points.at(-1)[1]]];

  return path(`M${extent.left} ${num(floor)}L${extent.left} ${num(line[0][1])}${spline(line)}L${extent.right} ${num(floor)}Z`, color);
}

// the part of a circle above a horizontal line that is below its centre
function capAbove(centerX, centerY, radius, lineY) {
  const half = Math.sqrt(radius * radius - (lineY - centerY) ** 2);

  return `M${num(centerX - half)} ${num(lineY)}A${num(radius)} ${num(radius)} 0 1 1 ${num(centerX + half)} ${num(lineY)}Z`;
}

// flat-bottomed cloud: half a pill with three soft bumps
export function cloud([left, bottom, width]) {
  const base = width * 0.17;
  const pill = `M${num(left)} ${num(bottom)}A${num(base)} ${num(base)} 0 0 1 ${num(left + base)} ${num(bottom - base)}H${num(left + width - base)}A${num(base)} ${num(base)} 0 0 1 ${num(left + width)} ${num(bottom)}Z`;
  const bumps = [[0.30, 0.6, 0.19], [0.54, 0.9, 0.25], [0.78, 0.3, 0.16]]
    .map(([offset, lift, size]) => capAbove(left + width * offset, bottom - base * lift, width * size, bottom))
    .join('');

  return path(pill + bumps, 'cloud');
}

function shrub([positionX, groundY, size]) {
  const bumps = [[-6, 1, 4.5], [0, 2, 6.5], [6.5, 0.5, 4]]
    .map(([offset, lift, radius]) => capAbove(positionX + offset * size, groundY - lift, radius * size, groundY))
    .join('');

  return path(bumps, 'shrub');
}

// baobab in a 100-unit tall box: bottle trunk, short thick branches, a flat crown of leaf clumps
export function baobabSymbol(scene) {
  const trunk = '<path d="M-21 0C-15 -5 -19 -28 -15 -42C-12 -52 -9 -57 -8 -63L8 -63C9 -57 12 -52 15 -42C19 -28 15 -5 21 0Z" style="fill:var(--wood)"/>';
  const branches = [[-6, -40, -84, -26, -64, 6.5], [-3, -20, -97, -10, -80, 6], [1, 3, -102, 1, -84, 6], [4, 23, -95, 11, -80, 6], [6, 42, -80, 27, -64, 6.5]]
    .map(([startX, endX, endY, controlX, controlY, thickness]) => `<path d="M${startX} -60Q${controlX} ${controlY} ${endX} ${endY}" style="fill:none;stroke:var(--wood);stroke-width:${thickness};stroke-linecap:round"/>`)
    .join('');
  const clumps = [[-43, -87, 14, 7], [-32, -95, 10, 6], [-21, -100, 13, 7], [-7, -104, 9, 5.5], [4, -105, 14, 7], [15, -102, 9, 5.5], [25, -98, 13, 7], [35, -91, 10, 6], [45, -83, 13, 6.5]]
    .map(([centerX, centerY, radiusX, radiusY]) => `<ellipse cx="${centerX}" cy="${centerY}" rx="${radiusX}" ry="${radiusY}" style="fill:var(--leaf)"/>`)
    .join('');

  return `<g id="${scene}-baobab">${trunk}${branches}${clumps}</g>`;
}

export function baobab(scene, positionX, baseY, height, wood, leaf, isMirrored = false) {
  const scale = height / 100;

  return `<use href="#${scene}-baobab" transform="translate(${num(positionX)} ${num(baseY)}) scale(${num(isMirrored ? -scale : scale)} ${num(scale)})" style="--wood:var(--scene-${wood});--leaf:var(--scene-${leaf})"/>`;
}

function wheel(centerX, centerY, radius) {
  return circle(centerX, centerY, radius, 'tyre') + circle(centerX, centerY, radius * 0.44, 'hub') + circle(centerX, centerY, radius * 0.16, 'tyre');
}

function shadow(left, length) {
  return `<ellipse cx="${num(left + length / 2)}" cy="0.5" rx="${num(length / 2 + 2)}" ry="3" ${paint('shadow')}/>`;
}

// a window with what is seen through it: passengers (head and shoulders) and the slanted highlight
function glazing(id, outline, people, shine) {
  const figures = people
    .map(([positionX, headY, radius]) => circle(positionX, headY, radius, 'person') +
      rect(positionX - radius * 1.7, headY + radius * 1.15, positionX + radius * 1.7, headY + radius * 4, 'person', radius * 1.2))
    .join('');
  const highlight = shine
    ? path(`M${num(shine[0])} ${shine[1]}L${num(shine[0] + 5)} ${shine[1]}L${num(shine[0] - 4)} ${shine[2]}L${num(shine[0] - 9)} ${shine[2]}Z`, 'glass-shine')
    : '';

  return `<clipPath id="${id}"><path d="${outline}"/></clipPath>${path(outline, 'glass')}<g clip-path="url(#${id})">${figures}${highlight}</g>`;
}

// Toyota-HiAce-like Luanda taxi: blue lower body, white upper body, luggage on the rack
export function van(scene, left) {
  const length = 150;
  const body = roundedPolygon([[left, -9], [left, -60], [left + 124, -60], [left + 146, -35], [left + length, -9]], [3, 7, 13, 8, 3]);
  const luggage = rect(left + 10, -64, left + 120, -62, 'rack', 1) +
    [16, 64, 112].map(offset => rect(left + offset, -63, left + offset + 2, -59, 'rack')).join('') +
    rect(left + 18, -77, left + 57, -63, 'cloth', 6) +
    rect(left + 29, -77, left + 32, -63, 'cloth-stripe') +
    rect(left + 43, -77, left + 46, -63, 'cloth-stripe') +
    rect(left + 62, -72, left + 92, -63, 'bag', 3) +
    rect(left + 75, -72, left + 77, -63, 'rack');
  const paintwork = path(body, 'van-white') +
    rect(left - 2, -33, left + length + 2, 0, 'van-blue') +
    rect(left - 2, -33, left + length + 2, -31, 'van-blue-shade') +
    rect(left - 2, -15, left + length + 2, 0, 'van-blue-shade') +
    rect(left + 63.5, -31, left + 64.7, -15, 'van-blue-shade') +
    rect(left + 95.5, -31, left + 96.7, -15, 'van-blue-shade') +
    rect(left + 68, -27, left + 75, -25, 'van-blue-shade', 1) +
    rect(left + 100, -27, left + 107, -25, 'van-blue-shade', 1) +
    circle(left + 30, -10, 14.5, 'tyre') +
    circle(left + 120, -10, 14.5, 'tyre');
  const windows = path(roundedRectPath(left + 7, -55, left + 33, -38, 3), 'glass') +
    glazing(`${scene}-van-middle`, roundedRectPath(left + 37, -55, left + 62, -38, 3), [[left + 50, -47, 4.3]]) +
    glazing(`${scene}-van-rear`, roundedRectPath(left + 66, -55, left + 92, -38, 3), [[left + 78, -46.5, 4.3]]) +
    glazing(`${scene}-van-front`, roundedPolygon([[left + 97, -55], [left + 123, -55], [left + 137, -38], [left + 97, -38]], [3, 3, 3, 3]), [[left + 113, -47, 4.3]], [left + 104, -55, -38]);
  const trim = rect(left + 136, -14, left + length + 2, -8, 'trim', 2) +
    rect(left - 2, -14, left + 12, -8, 'trim', 2) +
    rect(left + 144, -27, left + length + 0.5, -21, 'headlight', 2) +
    rect(left - 0.5, -31, left + 3, -22, 'taillight', 1.5);

  return `${shadow(left, length)}${luggage}<clipPath id="${scene}-van-body"><path d="${body}"/></clipPath><g clip-path="url(#${scene}-van-body)">${paintwork}</g>${windows}${trim}${wheel(left + 30, -11, 11)}${wheel(left + 120, -11, 11)}`;
}

// compact car in the accent colour; a broken one has nobody inside and the bonnet up
export function car(scene, left, { hasPeople = true, isBonnetOpen = false } = {}) {
  const length = 118;
  const body = roundedPolygon(
    [[left, -9], [left, -27], [left + 24, -31], [left + 41, -48], [left + 74, -48], [left + 93, -31], [left + 113, -27], [left + length, -18], [left + length, -9]],
    [3, 5, 7, 8, 8, 8, 7, 4, 3],
  );
  const paintwork = path(body, 'car') +
    rect(left - 2, -16, left + length + 2, 0, 'car-shade') +
    rect(left + 59, -31, left + 60.2, -16, 'car-shade') +
    rect(left + 63, -28, left + 70, -26, 'car-shade', 1) +
    rect(left + 36, -28, left + 43, -26, 'car-shade', 1) +
    circle(left + 25, -9, 13, 'tyre') +
    circle(left + 95, -9, 13, 'tyre');
  const windows = glazing(`${scene}-car-rear`, roundedPolygon([[left + 30, -32], [left + 44, -45], [left + 57, -45], [left + 57, -32]], [2, 4, 2, 2]), hasPeople ? [[left + 48, -38.5, 3.9]] : []) +
    glazing(`${scene}-car-front`, roundedPolygon([[left + 61, -32], [left + 61, -45], [left + 73, -45], [left + 88, -32]], [2, 2, 4, 2]), hasPeople ? [[left + 69, -38.5, 3.9]] : [], [left + 76, -45, -32]);
  const trim = rect(left + 112, -25, left + length + 0.5, -20.5, 'headlight', 2) +
    rect(left - 0.5, -26, left + 3, -20, 'taillight', 1.5) +
    rect(left + 106, -13, left + length + 1.5, -8, 'trim', 2) +
    rect(left - 1.5, -13, left + 10, -8, 'trim', 2);
  const bonnet = isBonnetOpen
    ? path(roundedPolygon([[left + 92, -31.5], [left + 107, -56], [left + 110.5, -54], [left + 96, -29.5]], [1, 1.5, 1.5, 1]), 'car-shade')
    : '';

  return `${shadow(left, length)}${bonnet}<clipPath id="${scene}-car-body"><path d="${body}"/></clipPath><g clip-path="url(#${scene}-car-body)">${paintwork}</g>${windows}${trim}${wheel(left + 25, -10, 10)}${wheel(left + 95, -10, 10)}`;
}

// soft headlight cone ahead of a vehicle, night only
export function beam(scene, left, lightY) {
  return `<linearGradient id="${scene}-beam" gradientUnits="userSpaceOnUse" x1="${left}" x2="${left + 96}"><stop offset="0" style="stop-color:var(--scene-headlight);stop-opacity:.2"/><stop offset="1" style="stop-color:var(--scene-headlight);stop-opacity:0"/></linearGradient><path class="scene-night" d="M${left} ${lightY - 2}L${left + 96} ${lightY - 14}L${left + 96} ${lightY + 26}L${left} ${lightY + 2}Z" fill="url(#${scene}-beam)"/>`;
}

// the sun by day, a crescent moon (the disc minus an offset disc) by night, with a soft glow
export function orb(scene, centerX, centerY, radius) {
  const position = `cx="${num(centerX)}" cy="${num(centerY)}"`;
  const glow = `<radialGradient id="${scene}-glow" gradientUnits="userSpaceOnUse" ${position} r="${radius * 3}"><stop offset="0" style="stop-color:var(--scene-orb-glow);stop-opacity:var(--scene-orb-glow-opacity)"/><stop offset="1" style="stop-color:var(--scene-orb-glow);stop-opacity:0"/></radialGradient><circle ${position} r="${radius * 3}" fill="url(#${scene}-glow)"/>`;
  const sun = `<circle class="scene-day" ${position} r="${radius}" ${paint('orb')}/>`;
  const moon = `<mask id="${scene}-crescent"><circle ${position} r="${radius}" fill="#fff"/><circle cx="${num(centerX + radius * 0.42)}" cy="${num(centerY - radius * 0.30)}" r="${num(radius * 0.86)}" fill="#000"/></mask><circle class="scene-night" ${position} r="${radius}" mask="url(#${scene}-crescent)" ${paint('orb')}/>`;

  return glow + sun + moon;
}

// (x, y, radius, opacity), night only
export function stars(list) {
  const dots = list
    .map(([positionX, positionY, radius, opacity]) => `<circle cx="${positionX}" cy="${positionY}" r="${radius}" opacity="${opacity}"/>`)
    .join('');

  return `<g class="scene-night" ${paint('star')}>${dots}</g>`;
}

// the far flat-topped mesas, cut at `floor`
export function mesas(extent, floor = 30) {
  const mesaRidge = tiled(MESA_RIDGE, extent.tiles);
  const mesaEdge = -mesaRidge[0][1] * SKYLINE;

  return path(roundedPolygon(
    [[extent.left, floor], [extent.left, mesaEdge], ...mesaRidge.map(([positionX, height]) => [positionX, -height * SKYLINE]), [extent.right, mesaEdge], [extent.right, floor]],
    [0, 0, ...mesaRidge.map(entry => entry[2]), 0, 0],
  ), 'mesa');
}

// the rolling hills in front of the mesas
export function hills(extent, floor = 30) {
  return ridge(tiled(HILL_RIDGE, extent.tiles).map(([positionX, height]) => [positionX, -height * SKYLINE]), extent, floor, 'hills');
}

// one small baobab on the hills of every tile
export function farBaobabs(scene, extent) {
  return extent.tiles
    .map(tile => baobab(scene, tileX(tile, FAR_BAOBAB[0]), FAR_BAOBAB[1], FAR_BAOBAB[2], 'tree-far', 'tree-far'))
    .join('');
}

// mesas, hills and the verge with their baobabs; `hasNearBaobab(tile, index)` drops a tree that is in the way
export function landscape(scene, extent, hasNearBaobab = () => true) {
  const nearBaobabs = extent.tiles
    .flatMap(tile => NEAR_BAOBABS
      .filter((entry, index) => hasNearBaobab(tile, index))
      .map(([positionX, baseY, height, isMirrored]) => baobab(scene, tileX(tile, positionX), baseY, height, 'trunk', 'crown', tile % 2 === 0 ? isMirrored : !isMirrored)))
    .join('');

  return mesas(extent) + hills(extent) + farBaobabs(scene, extent) + ridge(tiled(VERGE_RIDGE, extent.tiles), extent, 0, 'hills-near') + nearBaobabs;
}

// the road band with its edge, side line and centre dashes
export function road(left, right) {
  return rect(left, ROAD_TOP, right, ROAD_BOTTOM, 'road') +
    rect(left, ROAD_TOP, right, ROAD_TOP + 1.2, 'road-edge') +
    rect(left, ROAD_BOTTOM - 3, right, ROAD_BOTTOM - 1.8, 'road-line') +
    `<path d="M${left} -9.7H${right}" style="fill:none;stroke:var(--scene-road-line);stroke-width:1.8;stroke-dasharray:13 11"/>`;
}

// sandy ground below the road, with the lower foreground and its shrubs
export function ground(extent, depth) {
  const shrubs = extent.tiles
    .flatMap(tile => SHRUBS.map(([positionX, groundY, size]) => shrub([tileX(tile, positionX), groundY, size])))
    .join('');

  return rect(extent.left, ROAD_BOTTOM, extent.right, depth, 'ground') + ridge(tiled(FOREGROUND_RIDGE, extent.tiles), extent, depth, 'ground-near') + shrubs;
}

// A scene scales by the height of its view box and is anchored to the bottom; what lies outside the
// box is still drawn, the page crops it.
export function scene(name, viewTop, viewBottom, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${viewTop} ${SCENE_WIDTH} ${viewBottom - viewTop}" preserveAspectRatio="xMidYMax meet" overflow="visible" focusable="false"><defs>${baobabSymbol(name)}</defs>${body}</svg>\n`;
}

// A spot: a small picture of a fixed shape, drawn from its top left corner, with no sky of its own.
// It lies on whatever is behind it, so it suits an empty state, where a second landscape would be too much.
export function spot(name, width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" focusable="false"><defs>${baobabSymbol(name)}</defs>${body}</svg>\n`;
}
