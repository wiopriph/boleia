// Pictures of the cities, one landmark each, in the box of the landscapes (landscape-kit.mjs). The
// landmark stands near the middle (x from 16 to 80), where the narrowest card still shows it, and
// above y = -12: on a route the road covers what is below.
import { LEFT, NAME, RIGHT, SPAN, byNight, canopyRow, palm, roundTree, sky } from './landscape-kit.mjs';
import { baobab, circle, extentOf, hills, mesas, num, path, rect, ridge, stroke } from './parts.mjs';


function ripples(lines) {
  return stroke(lines.map(([from, to, lineY]) => `M${from} ${lineY}H${to}`).join(''), 'foam', 1.2);
}

// Luanda: the spire of the Agostinho Neto memorial over the bay, the towers of the Marginal behind it
function luanda() {
  const towers = [[-96, 12, 26], [-80, 9, 38], [-66, 14, 30], [-44, 10, 44], [-30, 13, 24], [-10, 9, 34], [84, 11, 40], [98, 14, 28], [116, 9, 48], [128, 13, 32], [150, 10, 22], [166, 12, 36], [186, 9, 26]];
  const skyline = towers.map(([left, width, height]) => rect(left, -40 - height, left + width, -40, 'mesa', 1)).join('');
  const windows = towers
    .flatMap(([left, width, height]) => [0.3, 0.55, 0.8]
      .filter(share => height * share > 8)
      .map(share => rect(left + 2, -40 - height * share, left + width - 2, -40 - height * share + 1.2, 'headlight')))
    .join('');
  const centerX = 48;
  const baseY = -22;
  // tall and thin, two blades of unequal height at the top, wide sloped buttresses at the foot
  const outline = `M${centerX - 0.6} -107L${centerX + 0.9} -104V-96H${centerX + 2.6}V-60H${centerX + 3.8}V-42L${centerX + 7} -36L${centerX + 21} ${baseY}H${centerX - 21}L${centerX - 7} -36L${centerX - 3.8} -42V-60H${centerX - 2.4}V-90H${centerX - 0.6}Z`;
  const shade = path(`M${centerX} -104L${centerX + 0.9} -104V-96H${centerX + 2.6}V-60H${centerX + 3.8}V-42L${centerX + 7} -36L${centerX + 21} ${baseY}H${centerX + 8}L${centerX} -40Z`, 'trim');

  return sky(92, -90, [[10, -100, 0.9], [70, -78, 0.7], [-50, -92, 0.8], [130, -100, 0.8], [180, -84, 0.7], [-110, -86, 0.7]]) +
    skyline +
    byNight(`<g style="opacity:.75">${windows}</g>`) +
    rect(LEFT, -40, RIGHT, 0, 'sea') +
    ripples([[-70, -54, -31], [8, 24, -34], [70, 86, -30], [110, 122, -35], [150, 168, -31], [-120, -106, -34]]) +
    path(`M${LEFT} -24C-120 -27 -40 -21 48 -20C130 -19 210 -25 ${RIGHT} -22V0H${LEFT}Z`, 'ground') +
    rect(centerX - 30, baseY - 1, centerX + 30, baseY + 3, 'smoke', 1) +
    path(outline, 'smoke') +
    shade +
    // lit from below at night, or it is lost against the sky
    byNight(`<g style="opacity:.4">${path(outline, 'hub')}</g>`) +
    path(`M${LEFT} -8C-110 -12 -30 -6 48 -7C130 -8 210 -12 ${RIGHT} -8V0H${LEFT}Z`, 'ground-near') +
    palm(-8, -12, 38, -5) + palm(106, -12, 42, 6) + palm(-84, -13, 34, 5) + palm(176, -13, 36, -5);
}

// Lubango: the Cristo Rei statue on its hill, the hairpins of Serra da Leba on the escarpment behind
function lubango() {
  const hillX = 30;
  const hillTop = -50;
  const statue = path(`M${hillX - 5} ${hillTop + 1}L${hillX - 3.4} ${hillTop - 13}H${hillX + 3.4}L${hillX + 5} ${hillTop + 1}Z`, 'smoke') +
    rect(hillX - 4.4, hillTop - 15, hillX + 4.4, hillTop - 12.5, 'van-white', 1) +
    // the robe, the arms held wide, the head
    path(`M${hillX - 3.4} ${hillTop - 15}L${hillX - 2.2} ${hillTop - 30}H${hillX + 2.2}L${hillX + 3.4} ${hillTop - 15}Z`, 'van-white') +
    path(`M${hillX - 13} ${hillTop - 28.4}Q${hillX} ${hillTop - 32} ${hillX + 13} ${hillTop - 28.4}L${hillX + 13} ${hillTop - 26}Q${hillX} ${hillTop - 28.6} ${hillX - 13} ${hillTop - 26}Z`, 'van-white') +
    circle(hillX, hillTop - 33.2, 2.3, 'van-white');

  return sky(72, -92, [[-10, -98, 0.9], [100, -102, 0.7], [-60, -90, 0.8], [-120, -80, 0.7], [210, -104, 0.9], [8, -84, 0.7]]) +
    path(`M${LEFT} -46C-120 -56 -60 -52 0 -56C50 -60 110 -90 160 -94C210 -97 260 -84 ${RIGHT} -78V0H${LEFT}Z`, 'mesa') +
    path(`M${LEFT} -28C-100 -32 -30 -34 30 -40C70 -44 100 -78 140 -84C190 -90 250 -70 ${RIGHT} -62V0H${LEFT}Z`, 'hills') +
    stroke('M128 -79L96 -67L124 -56L82 -46L116 -35L72 -26L102 -15', 'track', 2.6) +
    path(`M-44 0C-22 -26 4 ${hillTop} ${hillX} ${hillTop}C${hillX + 24} ${hillTop} 46 -26 70 0Z`, 'hills-near') +
    statue +
    ridge([[-100, -12], [-20, -17], [50, -11], [130, -16], [220, -11]], SPAN, 0, 'shrub') +
    roundTree(-22, -14, 12) + roundTree(74, -12, 10) + roundTree(-70, -15, 13) + roundTree(150, -14, 12) + roundTree(196, -13, 10);
}

// Malanje: the Kalandula falls, curtains of water over a wide rock wall under the forest
function malanje() {
  const lip = -66;
  const foot = -17;
  // (left, right, how far below the lip the water starts)
  const water = [[-66, -58, 3], [-48, -10, 0], [-2, 6, 4], [14, 74, 0], [82, 90, 5], [98, 136, 1], [146, 153, 4]]
    .map(([left, right, drop]) => path(`M${left} ${lip + drop + 2}Q${left} ${lip + drop} ${left + 2} ${lip + drop}H${right - 2}Q${right} ${lip + drop} ${right} ${lip + drop + 2}L${right + 3} ${foot + 4}H${left - 3}Z`, 'van-white'))
    .join('');
  // thin streaks inside the wide curtains, so they read as falling water
  const streaks = [[-40, 6, 30], [-26, 10, 36], [-18, 4, 22], [24, 8, 34], [36, 3, 24], [50, 12, 38], [62, 5, 28], [108, 7, 32], [122, 3, 26]]
    .map(([positionX, start, length]) => `M${positionX} ${lip + start}V${lip + start + length}`)
    .join('');
  const strata = [[-76, -70, -50], [-8, -4, -44], [76, 80, -38], [138, 144, -48], [-8, -3, -30], [92, 96, -28]]
    .map(([from, to, lineY]) => `M${from} ${lineY}H${to}`)
    .join('');
  const mist = [[-50, 13], [-22, 16], [10, 12], [44, 19], [86, 12], [116, 16], [148, 11]]
    .map(([centerX, radius]) => `<ellipse cx="${centerX}" cy="${foot + 1}" rx="${radius * 1.5}" ry="${radius * 0.75}" style="fill:var(--scene-foam)"/>`)
    .join('');
  const treeLine = [[LEFT, lip - 9], [RIGHT, lip - 9]];

  return sky(104, -96, [[14, -102, 0.9], [60, -98, 0.7], [-60, -100, 0.8], [160, -100, 0.8], [-110, -94, 0.7]]) +
    ridge([[-120, -86], [-40, -80], [30, -88], [110, -82], [190, -88]], SPAN, 0, 'hills') +
    rect(LEFT, lip - 10, RIGHT, lip, 'forest') +
    canopyRow(treeLine, 11, 6, 'forest') +
    rect(LEFT, lip, RIGHT, foot, 'trunk') +
    stroke(strata, 'bag', 1.6) +
    water +
    stroke(streaks, 'hub', 1.3) +
    rect(LEFT, foot, RIGHT, 0, 'sea') +
    mist +
    ripples([[-24, -10, -6], [40, 58, -5], [96, 110, -7], [150, 164, -5], [-80, -66, -5]]) +
    path(`M${LEFT} 0V-56C-170 -64 -118 -58 -96 -34C-84 -20 -78 0 -72 0Z`, 'forest') +
    path(`M${RIGHT} 0V-56C266 -64 214 -58 192 -34C180 -20 174 0 168 0Z`, 'forest') +
    roundTree(-108, -30, 30) + roundTree(-88, -14, 22) + roundTree(204, -30, 30) + roundTree(184, -14, 22);
}

// a flamboyant in bloom: a forked trunk under a wide flat red crown
function acacia(baseX, baseY, height) {
  const top = baseY - height;
  const spread = height * 0.62;
  const crown = [[-0.55, 0.14, 0.5, 0.2], [0.5, 0.12, 0.52, 0.2], [0, 0, 0.62, 0.24], [-0.2, 0.2, 0.4, 0.14], [0.26, 0.2, 0.4, 0.14]]
    .map(([offsetX, offsetY, radiusX, radiusY]) => `<ellipse cx="${baseX + offsetX * spread}" cy="${top + (offsetY + 0.16) * height}" rx="${radiusX * spread}" ry="${radiusY * height}" style="fill:var(--scene-bloom)"/>`)
    .join('');

  return stroke(`M${baseX} ${baseY}V${baseY - height * 0.45}M${baseX} ${baseY - height * 0.42}L${baseX - spread * 0.5} ${top + height * 0.3}M${baseX} ${baseY - height * 0.42}L${baseX + spread * 0.5} ${top + height * 0.28}`, 'trunk', height * 0.07) + crown;
}

// Benguela: the red acacias along Praia Morena, the headland of Ponta do Sombreiro across the bay
function benguela() {
  const shore = `M${LEFT} -30C-120 -34 -40 -32 20 -27C70 -23 120 -24 170 -27C220 -30 260 -28 ${RIGHT} -26`;
  const houses = [[-70, 22, 12], [-44, 16, 9], [96, 20, 11], [120, 15, 8]]
    .map(([left, width, height]) => rect(left, -30 - height, left + width, -28, 'van-white') + path(`M${left - 2} ${-30 - height}L${left + width / 2} ${-36 - height}L${left + width + 2} ${-30 - height}Z`, 'cloth'))
    .join('');

  return sky(96, -92, [[12, -102, 0.9], [60, -96, 0.7], [-60, -94, 0.8], [150, -100, 0.8], [210, -88, 0.7]]) +
    path(`M92 -50C120 -52 136 -74 162 -74C186 -74 204 -58 232 -52C250 -50 270 -50 ${RIGHT} -50Z`, 'mesa') +
    rect(LEFT, -50, RIGHT, 0, 'sea') +
    ripples([[-90, -74, -44], [-20, -6, -40], [56, 70, -45], [130, 146, -41], [190, 204, -44]]) +
    path(`${shore}V0H${LEFT}Z`, 'ground') +
    stroke(shore, 'foam', 1.6) +
    houses +
    path(`M${LEFT} -12C-110 -16 -30 -10 48 -11C130 -12 210 -16 ${RIGHT} -12V0H${LEFT}Z`, 'ground-near') +
    acacia(-96, -14, 34) + acacia(46, -13, 52) + acacia(150, -14, 36) + acacia(226, -13, 30) + acacia(-18, -15, 26);
}

function flamingo(baseX, baseY, isMirrored = false) {
  const side = isMirrored ? -1 : 1;

  return stroke(`M${baseX - 1.2 * side} ${baseY}V${baseY - 9}M${baseX + 1.4 * side} ${baseY}V${baseY - 9}`, 'flamingo', 0.9) +
    `<ellipse cx="${baseX}" cy="${baseY - 11.5}" rx="5" ry="3.3" style="fill:var(--scene-flamingo)"/>` +
    stroke(`M${baseX + 3.6 * side} ${baseY - 12.5}C${baseX + 8 * side} ${baseY - 14} ${baseX + 2.5 * side} ${baseY - 19} ${baseX + 6 * side} ${baseY - 22}`, 'flamingo', 1.5) +
    circle(baseX + 6.4 * side, baseY - 22.4, 1.5, 'flamingo') +
    path(`M${baseX + 7.4 * side} ${baseY - 23}L${baseX + 10 * side} ${baseY - 21.6}L${baseX + 7.6 * side} ${baseY - 21.2}Z`, 'trim');
}

// a ship-to-shore crane: a portal on legs, the boom raised over the water
function crane(left, quayY) {
  const top = quayY - 34;

  return stroke(`M${left} ${quayY}V${top}M${left + 12} ${quayY}V${top}M${left} ${quayY - 12}H${left + 12}M${left} ${quayY - 12}L${left + 12} ${quayY - 24}M${left - 6} ${top}H${left + 16}M${left + 6} ${top}V${top - 9}M${left + 6} ${top - 9}L${left + 34} ${top - 3}M${left + 6} ${top - 9}L${left - 6} ${top}M${left + 16} ${top}H${left + 34}`, 'rack', 1.5) +
    rect(left + 20, top, left + 24, top + 3, 'cloth');
}

// Lobito: flamingos on the sand spit (the restinga), the cranes of the port and a ship across the bay
function lobito() {
  const quayY = -48;
  const containers = [[92, 'cloth'], [100, 'car'], [108, 'cloth-stripe'], [116, 'cloth'], [96, 'cloth-stripe', 5], [104, 'cloth', 5], [112, 'car', 5]]
    .map(([left, color, lift = 0]) => rect(left, quayY - 11 - lift, left + 7.4, quayY - 6.4 - lift, color))
    .join('');
  const ship = path(`M84 ${quayY - 6}H138L132 ${quayY + 2}H88Z`, 'trim') + containers + rect(126, quayY - 15, 134, quayY - 6, 'van-white', 1);
  const spit = `M${LEFT} -22C-120 -28 -40 -30 30 -26C90 -22 150 -24 ${RIGHT} -18`;

  return sky(98, -94, [[6, -102, 0.9], [150, -98, 0.7], [-60, -96, 0.8], [200, -90, 0.8], [-120, -88, 0.7]]) +
    path(`M${LEFT} -52C-140 -62 -90 -58 -40 -60C0 -62 30 -56 60 -52Z`, 'mesa') +
    rect(LEFT, -52, RIGHT, 0, 'sea') +
    rect(-30, quayY - 2, 150, quayY + 2, 'smoke') +
    crane(4, quayY - 2) + crane(42, quayY - 2) +
    ship +
    ripples([[-90, -74, -42], [10, 24, -38], [70, 86, -40], [150, 166, -37], [196, 210, -41]]) +
    path(`${spit}V0H${LEFT}Z`, 'ground') +
    stroke(spit, 'foam', 1.6) +
    path(`M${LEFT} -6C-110 -10 -30 -4 48 -5C130 -6 210 -10 ${RIGHT} -6V0H${LEFT}Z`, 'ground-near') +
    flamingo(26, -13) + flamingo(44, -16, true) + flamingo(70, -12) + flamingo(-38, -14, true) + flamingo(150, -13) +
    palm(-104, -20, 34, 5) + palm(200, -16, 32, -5);
}

// welwitschia: two long strap leaves split at the ends, lying on the sand around a low woody crown
function welwitschia(centerX, baseY, size) {
  const leaf = side => `M${centerX} ${baseY - 5 * size}C${centerX + 10 * side * size} ${baseY - 13 * size} ${centerX + 26 * side * size} ${baseY - 12 * size} ${centerX + 33 * side * size} ${baseY - 2 * size}L${centerX + 27 * side * size} ${baseY - 4 * size}L${centerX + 25 * side * size} ${baseY + 1 * size}L${centerX + 20 * side * size} ${baseY - 4 * size}L${centerX + 16 * side * size} ${baseY + 1 * size}C${centerX + 11 * side * size} ${baseY - 4 * size} ${centerX + 5 * side * size} ${baseY - 2 * size} ${centerX} ${baseY - 1 * size}Z`;

  return path(leaf(-1) + leaf(1), 'crown') +
    `<ellipse cx="${centerX}" cy="${baseY - 3.4 * size}" rx="${5.4 * size}" ry="${3 * size}" style="fill:var(--scene-trunk)"/>` +
    [-2.6, 0, 2.6].map(offset => `<ellipse cx="${centerX + offset * size}" cy="${baseY - 6.4 * size}" rx="${0.9 * size}" ry="${1.8 * size}" style="fill:var(--scene-cloth)"/>`).join('');
}

// Moçâmedes: the dunes of the Namib running into the ocean, a welwitschia on the sand
function mocamedes() {
  const flatTop = (left, right, top) => `M${left - 10} -46L${left} ${top + 2}Q${left + 1} ${top} ${left + 4} ${top}H${right - 4}Q${right - 1} ${top} ${right} ${top + 2}L${right + 10} -46Z`;
  const shore = `M${LEFT} -10C-150 -14 -110 -22 -80 -34C-62 -41 -44 -46 -24 -48`;

  return sky(84, -86, [[12, -100, 0.9], [36, -86, 0.7], [-60, -98, 0.8], [140, -96, 0.8], [200, -88, 0.9]]) +
    path(flatTop(150, 204, -64), 'mesa') +
    rect(LEFT, -48, 20, 0, 'sea') +
    ripples([[-150, -134, -40], [-110, -96, -30], [-170, -156, -22], [-70, -58, -43]]) +
    ridge([[-24, -48], [20, -60], [70, -46], [120, -58], [180, -44], [240, -54]], { left: -24, right: RIGHT }, 0, 'dune') +
    path(`${shore}C0 -44 40 -30 90 -34C150 -38 230 -26 ${RIGHT} -30V0H${LEFT}Z`, 'ground') +
    stroke(shore, 'foam', 1.6) +
    ridge([[-100, -8], [-20, -14], [60, -8], [140, -13], [220, -7]], SPAN, 0, 'ground-near') +
    welwitschia(48, -15, 1.25) + welwitschia(168, -18, 0.6) + welwitschia(-52, -17, 0.5);
}

// M'banza Kongo: the roofless stone walls of the Kulumbimbi cathedral on the hilltop, the old tree next to them
function mbanzaKongo() {
  const groundY = -18;
  const midRidge = [[LEFT, -50], [-110, -58], [-30, -48], [50, -60], [130, -50], [210, -60], [RIGHT, -52]];
  // the gable wall with its doorway and window open to the sky
  const gable = `<path fill-rule="evenodd" d="M24 ${groundY}V-46L46 -64L68 -46V${groundY}ZM39 ${groundY}V-33A7 7 0 0 1 53 -33V${groundY}ZM42.8 -48.5A3.2 3.2 0 1 0 49.2 -48.5A3.2 3.2 0 1 0 42.8 -48.5Z" style="fill:var(--scene-trunk)"/>`;
  const sideWalls = `M-8 ${groundY}V-37L-2 -40L3 -35L10 -39L16 -36L24 -42V${groundY}ZM68 ${groundY}V-38L74 -41L78 -34L84 -36V${groundY}Z`;
  // the same stone as the gable, in shade
  const sideWall = path(sideWalls, 'trunk') + path(sideWalls, 'shadow');
  const stones = stroke('M28 -30H36M56 -26H64M30 -42H37M55 -40H63M-2 -27H6M12 -24H20', 'bag', 1.2);

  return sky(100, -94, [[14, -102, 0.9], [60, -100, 0.7], [-60, -98, 0.8], [160, -100, 0.8]]) +
    ridge([[-120, -76], [-40, -66], [30, -78], [110, -68], [190, -78]], SPAN, 0, 'mesa') +
    ridge(midRidge.slice(1, -1), SPAN, 0, 'hills') +
    canopyRow(midRidge, 11, 5, 'crown') +
    ridge([[-120, -24], [-40, -20], [40, -19], [120, -21], [210, -25]], SPAN, 0, 'hills-near') +
    roundTree(112, groundY - 1, 52, 'forest') +
    sideWall + gable + stones +
    ridge([[-100, -8], [-20, -12], [60, -7], [140, -11], [220, -7]], SPAN, 0, 'shrub') +
    roundTree(-52, -16, 22) + roundTree(-84, -13, 16) + roundTree(176, -15, 20);
}

function wagon(left, railY, color) {
  return rect(left, railY - 13, left + 26, railY - 3, color, 1.5) +
    rect(left + 3, railY - 11, left + 9, railY - 7.5, 'glass', 0.8) + rect(left + 11, railY - 11, left + 17, railY - 7.5, 'glass', 0.8) + rect(left + 19, railY - 11, left + 23.5, railY - 7.5, 'glass', 0.8) +
    circle(left + 6, railY - 2.4, 2.4, 'tyre') + circle(left + 20, railY - 2.4, 2.4, 'tyre');
}

// Huambo: a train of the Benguela railway crossing the plateau, the granite hills behind
function huambo() {
  const far = extentOf([-1, 0, 1]);
  const railY = -20;
  const locomotive = path(`M70 ${railY - 3}V${railY - 14}H84V${railY - 17}H96Q100 ${railY - 17} 101 ${railY - 13}L104 ${railY - 3}Z`, 'forest') +
    rect(70, railY - 8, 104, railY - 6.4, 'cloth-stripe') +
    rect(87, railY - 15, 95, railY - 10.5, 'glass', 0.8) +
    circle(76, railY - 2.4, 2.4, 'tyre') + circle(86, railY - 2.4, 2.4, 'tyre') + circle(97, railY - 2.4, 2.4, 'tyre') +
    rect(103, railY - 7.4, 105.4, railY - 5, 'headlight', 0.8);

  return sky(18, -90, [[60, -102, 0.9], [100, -96, 0.7], [-50, -98, 0.8], [160, -100, 0.9], [220, -90, 0.7]]) +
    `<g transform="translate(-104 -22) scale(0.5)">${mesas(far, 0)}${hills(far, 0)}</g>` +
    // the granite domes of the planalto
    path('M96 -34C104 -62 120 -72 136 -72C154 -72 168 -58 176 -34Z', 'smoke') +
    path('M-96 -34C-90 -52 -78 -58 -66 -58C-52 -58 -42 -48 -36 -34Z', 'smoke') +
    ridge([[-120, -32], [-40, -37], [40, -33], [120, -38], [200, -33]], SPAN, 0, 'hills-near') +
    roundTree(-16, -34, 15) + roundTree(126, -35, 13) + roundTree(214, -34, 14) + roundTree(-130, -34, 13) +
    path(`M${LEFT} ${railY - 1}H${RIGHT}V${railY + 4}H${LEFT}Z`, 'ground-near') +
    rect(LEFT, railY - 0.8, RIGHT, railY + 0.4, 'trim') +
    `<g transform="translate(-43 ${-railY * 0.5}) scale(1.5)">${wagon(12, railY, 'cloth')}${wagon(41, railY, 'bag')}${locomotive}</g>` +
    ridge([[-110, -9], [-20, -13], [70, -7], [160, -12], [240, -8]], SPAN, 0, 'shrub') +
    roundTree(-60, -11, 16) + roundTree(150, -10, 14);
}

// Cuito: the bronze statue of Silva Porto on its plinth in the garden, the plateau behind
function cuito() {
  const far = extentOf([-1, 0, 1]);
  const centerX = 48;
  const baseY = -17;
  const plinth = rect(centerX - 12, baseY - 4, centerX + 12, baseY, 'smoke', 1) +
    path(`M${centerX - 7} ${baseY - 4}L${centerX - 5.4} ${baseY - 30}H${centerX + 5.4}L${centerX + 7} ${baseY - 4}Z`, 'hub') +
    rect(centerX - 7, baseY - 32.4, centerX + 7, baseY - 30, 'smoke', 0.8);
  const top = baseY - 32.4;
  // a standing figure in a long coat and a wide hat, a staff in one hand
  const figure = path(`M${centerX - 4} ${top}L${centerX - 3.2} ${top - 18}Q${centerX} ${top - 20.4} ${centerX + 3.2} ${top - 18}L${centerX + 4.2} ${top}Z`, 'bag') +
    stroke(`M${centerX + 3} ${top - 16}L${centerX + 6.6} ${top - 9}`, 'bag', 2) +
    stroke(`M${centerX + 7} ${top - 22}V${top}`, 'bag', 1) +
    circle(centerX, top - 21.6, 2.5, 'bag') +
    rect(centerX - 4.6, top - 23.6, centerX + 4.6, top - 22.6, 'bag', 0.5);
  const beds = [-22, -10, 26, 64, 104, 118]
    .map(positionX => `<ellipse cx="${positionX}" cy="${baseY + 3}" rx="7" ry="2.6" style="fill:var(--scene-crown)"/>${circle(positionX - 3, baseY + 1.6, 1.3, 'bloom')}${circle(positionX + 2, baseY + 2.4, 1.3, 'cloth-stripe')}${circle(positionX + 4.4, baseY + 1.2, 1.1, 'bloom')}`)
    .join('');

  return sky(96, -92, [[8, -100, 0.9], [-40, -94, 0.7], [-90, -98, 0.8], [150, -100, 0.9], [220, -92, 0.7]]) +
    `<g transform="translate(-60 -24) scale(0.5)">${mesas(far, 0)}${hills(far, 0)}</g>` +
    ridge([[-120, -24], [-40, -30], [40, -24], [120, -31], [200, -25]], SPAN, 0, 'hills-near') +
    roundTree(-30, -22, 26) + roundTree(-58, -21, 18) + roundTree(126, -22, 28) + roundTree(152, -21, 18) + roundTree(-130, -22, 20) + roundTree(226, -22, 22) +
    path(`M${LEFT} ${baseY - 2}H${RIGHT}V0H${LEFT}Z`, 'ground') +
    beds + plinth + figure +
    ridge([[-110, -6], [-20, -9], [70, -5], [160, -8], [240, -6]], SPAN, 0, 'ground-near');
}

function mangrove(centerX, waterY, size) {
  const roots = [-8, -4, 0, 4, 8].map(offset => `M${centerX + offset * size * 0.6} ${waterY - 6 * size}Q${centerX + offset * size} ${waterY - 3 * size} ${centerX + offset * size * 1.3} ${waterY}`).join('');

  return stroke(roots, 'trunk', 0.9) +
    `<ellipse cx="${centerX}" cy="${waterY - 9 * size}" rx="${12 * size}" ry="${5.4 * size}" style="fill:var(--scene-forest)"/>` +
    `<ellipse cx="${centerX - 7 * size}" cy="${waterY - 7.4 * size}" rx="${7 * size}" ry="${3.6 * size}" style="fill:var(--scene-crown)"/>`;
}

// Soyo: the stone pillar of Ponta do Padrão at the mouth of the Congo, mangroves, an oil platform at sea
function soyo() {
  const centerX = 46;
  const baseY = -18;
  const padrao = rect(centerX - 8, baseY - 3, centerX + 8, baseY, 'smoke', 0.8) +
    rect(centerX - 5.4, baseY - 6, centerX + 5.4, baseY - 3, 'hub', 0.8) +
    rect(centerX - 2.6, baseY - 38, centerX + 2.6, baseY - 6, 'van-white') +
    rect(centerX + 0.6, baseY - 38, centerX + 2.6, baseY - 6, 'hub') +
    rect(centerX - 4.4, baseY - 45, centerX + 4.4, baseY - 38, 'van-white', 0.8) +
    rect(centerX - 1.1, baseY - 56, centerX + 1.1, baseY - 45, 'van-white') +
    rect(centerX - 4.2, baseY - 52.6, centerX + 4.2, baseY - 50.4, 'van-white');
  const platformX = 124;
  const platform = stroke(`M${platformX} -50V-60M${platformX + 16} -50V-60M${platformX} -56L${platformX + 16} -60M${platformX + 4} -64L${platformX + 7} -78L${platformX + 10} -64M${platformX + 16} -62L${platformX + 26} -70`, 'rack', 1.3) +
    rect(platformX - 3, -64, platformX + 19, -60, 'rack', 0.8) +
    path(`M${platformX + 26} -70C${platformX + 23} -74 ${platformX + 28} -76 ${platformX + 27} -81C${platformX + 32} -77 ${platformX + 31} -73 ${platformX + 28} -70Z`, 'cloth-stripe');
  const point = `M${LEFT} -12C-120 -16 -30 -22 ${centerX} -22C90 -22 120 -14 150 -6C160 -3 170 0 176 0H${LEFT}Z`;

  return sky(88, -94, [[10, -102, 0.9], [-50, -96, 0.7], [160, -98, 0.8], [210, -86, 0.7], [-110, -90, 0.8]]) +
    rect(LEFT, -50, RIGHT, 0, 'sea') +
    platform +
    ripples([[-80, -64, -44], [70, 86, -42], [150, 166, -40], [190, 206, -45], [96, 110, -32], [200, 214, -24]]) +
    mangrove(-70, -34, 1.3) + mangrove(-116, -30, 1) + mangrove(206, -30, 1.2) + mangrove(-28, -38, 0.8) +
    path(point, 'ground') +
    padrao +
    path(`M${LEFT} -5C-110 -9 -30 -8 30 -7C80 -6 110 -3 130 0H${LEFT}Z`, 'ground-near') +
    palm(-6, -17, 36, -5) + palm(92, -15, 30, 6) + palm(-150, -12, 34, 5);
}

function bananaPlant(baseX, baseY, height) {
  const leaves = [[-34, 1], [-14, 1.15], [8, 1.1], [30, 0.95], [-52, 0.7], [50, 0.75]]
    .map(([angle, length]) => `<ellipse cx="0" cy="${-height * 0.36 * length}" rx="${height * 0.13}" ry="${height * 0.36 * length}" transform="translate(${baseX} ${baseY - height * 0.42}) rotate(${angle})" style="fill:var(--scene-${Math.abs(angle) > 40 ? 'forest' : 'crown'})"/>`)
    .join('');

  return leaves + rect(baseX - height * 0.05, baseY - height * 0.46, baseX + height * 0.05, baseY, 'shrub', height * 0.04);
}

// Caxito: the Dande river among banana fields, a crocodile on the sand bank
function caxito() {
  const river = `M${LEFT} -34C-120 -40 -60 -30 0 -32C60 -34 110 -44 170 -40C220 -37 260 -42 ${RIGHT} -40V-12C240 -10 180 -16 120 -13C60 -10 0 -6 -60 -9C-120 -12 -170 -8 ${LEFT} -10Z`;
  // long and low: the snout to the right, the tail curling away to the left
  const crocodile = path('M18 -15C24 -20 38 -22 52 -21L60 -22.4L63 -21L72 -20.4C78 -20 84 -19 86 -17.4L72 -16L60 -15.4H30C22 -15 10 -13.4 2 -15.4C8 -15.8 14 -15.6 18 -15Z', 'forest') +
    path('M30 -20.6L32 -23L34 -20.9L37 -23.6L39 -21.2L42 -23.8L44 -21.3L47 -23.6L49 -21.2Z', 'forest') +
    stroke('M34 -15.6L32 -12.4M52 -15.6L54 -12.4', 'forest', 2) +
    circle(64, -20.6, 0.8, 'van-white') +
    stroke('M72 -17.6H84', 'crown', 0.7);

  return sky(100, -90, [[50, -102, 0.9], [8, -92, 0.7], [-40, -98, 0.8], [150, -100, 0.8], [210, -88, 0.7]]) +
    ridge([[-100, -52], [0, -46], [90, -53], [190, -47]], SPAN, 0, 'hills') +
    baobab(NAME, 150, -44, 34, 'tree-far', 'tree-far') + baobab(NAME, -104, -44, 26, 'tree-far', 'tree-far') +
    rect(LEFT, -46, RIGHT, 0, 'hills-near') +
    bananaPlant(-70, -36, 34) + bananaPlant(-40, -37, 28) + bananaPlant(12, -36, 38) + bananaPlant(96, -41, 32) + bananaPlant(126, -42, 26) + bananaPlant(204, -42, 30) +
    path(river, 'sea') +
    ripples([[-90, -74, -24], [-10, 6, -27], [110, 126, -30], [180, 196, -27]]) +
    `<g transform="translate(-17.6 6) scale(1.4)">${path('M-20 -12C10 -22 60 -24 104 -16C90 -11 60 -8 30 -8C10 -8 -8 -9 -20 -12Z', 'ground')}${crocodile}</g>` +
    rect(LEFT, -11, RIGHT, 0, 'shrub') +
    ridge([[-110, -7], [-20, -10], [70, -6], [160, -9], [240, -6]], SPAN, 0, 'ground-near');
}

// an open fishing boat pulled up on the sand, the bow to the right
function fishingBoat(left, baseY, color) {
  return path(`M${left} ${baseY - 8}H${left + 30}L${left + 25} ${baseY}H${left + 4}Z`, color) +
    rect(left + 0.6, baseY - 8, left + 29.4, baseY - 6.2, 'van-white') +
    stroke(`M${left + 9} ${baseY - 8}V${baseY - 12}M${left + 19} ${baseY - 8}V${baseY - 12}`, 'trim', 1);
}

// Sumbe: the ruin of the small fort of Quicombo on a rocky point over the bay, fishing boats below
function sumbe() {
  const wallTop = -56;
  const rockTop = -42;
  // a crenellated wall that breaks off to the right, a round turret at its corner
  const wall = `M30 ${rockTop}V${wallTop}H34V${wallTop - 3}H38V${wallTop}H42V${wallTop - 3}H46V${wallTop}H50V${wallTop - 3}H54V${wallTop}H60L63 ${wallTop + 5}L68 ${wallTop + 3}L71 ${wallTop + 9}L76 ${wallTop + 8}V${rockTop}Z`;
  const turret = `M19 ${rockTop}V${wallTop - 6}Q25 ${wallTop - 12} 31 ${wallTop - 6}V${rockTop}Z`;
  const fort = path(wall, 'trunk') +
    path(turret, 'trunk') +
    path(`M25 ${rockTop}V${wallTop - 6}Q28 ${wallTop - 9} 31 ${wallTop - 6}V${rockTop}Z`, 'shadow') +
    path(`M44 ${rockTop}V${rockTop - 7}A4 4 0 0 1 52 ${rockTop - 7}V${rockTop}Z`, 'shadow') +
    rect(23.6, wallTop - 1, 25.4, wallTop + 3, 'shadow');

  return sky(102, -92, [[4, -100, 0.9], [60, -98, 0.7], [-60, -94, 0.8], [150, -100, 0.8], [210, -88, 0.7]]) +
    path(`M${LEFT} -50C-150 -60 -110 -62 -70 -56C-50 -53 -30 -50 -10 -50Z`, 'mesa') +
    rect(LEFT, -50, RIGHT, 0, 'sea') +
    ripples([[100, 116, -42], [140, 156, -36], [190, 206, -43], [-90, -76, -40], [-140, -124, -34]]) +
    // the point the fort stands on
    path(`M-26 -20C-12 -34 4 ${rockTop} 24 ${rockTop}H80C94 ${rockTop} 104 -32 116 -20Z`, 'hills-near') +
    fort +
    path(`M${LEFT} -22C-120 -26 -40 -24 30 -22C90 -20 150 -22 ${RIGHT} -18V0H${LEFT}Z`, 'ground') +
    path(`M${LEFT} -7C-110 -11 -30 -5 48 -6C130 -7 210 -11 ${RIGHT} -7V0H${LEFT}Z`, 'ground-near') +
    fishingBoat(118, -13, 'car') + fishingBoat(-58, -12, 'cloth') +
    palm(-12, -17, 34, -5) + palm(176, -16, 36, 6) + palm(-110, -18, 32, 5);
}

// Porto Amboim: the wooden pier of the coffee port, sacks waiting on it, the fishermen's boats on the beach
function portoAmboim() {
  const deckY = -40;
  const piles = [10, 26, 42, 58, 74, 90].map(positionX => `M${positionX} ${deckY}V${deckY + 16}`).join('');
  const sacks = [[52, 0], [59, 0], [66, 0], [55.5, -4.4], [62.5, -4.4]]
    .map(([left, lift]) => `<ellipse cx="${left + 3.4}" cy="${deckY - 5.4 + lift}" rx="3.9" ry="2.5" style="fill:var(--scene-road-edge)"/>`)
    .join('');
  const shed = rect(74, deckY - 14, 92, deckY - 3, 'van-white') + path(`M72 ${deckY - 14}L83 ${deckY - 20}L94 ${deckY - 14}Z`, 'cloth') + rect(80, deckY - 10, 86, deckY - 3, 'shadow');

  return sky(22, -90, [[60, -100, 0.9], [100, -94, 0.7], [-50, -98, 0.8], [150, -100, 0.8], [210, -88, 0.7]]) +
    path(`M110 -50C140 -52 160 -68 190 -68C220 -68 250 -56 ${RIGHT} -52V-50Z`, 'mesa') +
    rect(LEFT, -50, RIGHT, 0, 'sea') +
    ripples([[-90, -74, -42], [-30, -14, -36], [120, 136, -38], [170, 186, -44], [210, 224, -34]]) +
    stroke(piles, 'bag', 1.6) +
    rect(-4, deckY - 3, 98, deckY, 'bag', 0.8) +
    sacks + shed +
    path(`M${LEFT} -26C-120 -30 -60 -30 0 -27C60 -24 130 -22 200 -24C240 -25 270 -24 ${RIGHT} -22V0H${LEFT}Z`, 'ground') +
    stroke(`M${LEFT} -26C-120 -30 -60 -30 0 -27C60 -24 130 -22 200 -24C240 -25 270 -24 ${RIGHT} -22`, 'foam', 1.6) +
    path(`M${LEFT} -7C-110 -11 -30 -5 48 -6C130 -7 210 -11 ${RIGHT} -7V0H${LEFT}Z`, 'ground-near') +
    fishingBoat(8, -13, 'car') + fishingBoat(46, -15, 'cloth') + fishingBoat(-40, -14, 'cloth-stripe') + fishingBoat(120, -13, 'forest') +
    palm(-84, -18, 36, 5) + palm(176, -16, 34, -5);
}

// a round house with a thatched cone for a roof
function hut(centerX, baseY, size) {
  return rect(centerX - 7 * size, baseY - 8 * size, centerX + 7 * size, baseY, 'trunk') +
    rect(centerX - 1.8 * size, baseY - 6 * size, centerX + 1.8 * size, baseY, 'shadow') +
    path(`M${centerX - 10 * size} ${baseY - 7 * size}L${centerX} ${baseY - 19 * size}L${centerX + 10 * size} ${baseY - 7 * size}Z`, 'road-edge');
}

// a long-horned cow, the head to the right
function cow(left, baseY, color) {
  return stroke(`M${left + 3} ${baseY - 7}V${baseY}M${left + 6} ${baseY - 7}V${baseY}M${left + 15} ${baseY - 7}V${baseY}M${left + 18} ${baseY - 7}V${baseY}`, color, 1.5) +
    rect(left, baseY - 13, left + 21, baseY - 5.4, color, 3) +
    path(`M${left + 18} ${baseY - 13}L${left + 25} ${baseY - 14}L${left + 27} ${baseY - 9}L${left + 22} ${baseY - 8}Z`, color) +
    stroke(`M${left + 23} ${baseY - 14}Q${left + 21} ${baseY - 19} ${left + 25} ${baseY - 21}M${left + 25} ${baseY - 14}Q${left + 29} ${baseY - 17} ${left + 30} ${baseY - 21}`, 'van-white', 1) +
    stroke(`M${left} ${baseY - 12}Q${left - 2.4} ${baseY - 8} ${left - 1.4} ${baseY - 4}`, color, 0.9);
}

// Ondjiva: a homestead of the Cunene plain under a great baobab, long-horned cattle in front
function ondjiva() {
  const fence = [];

  for (let positionX = -62; positionX <= 22; positionX += 4) {
    fence.push(`M${positionX} -30V-${37 + (positionX % 8 === 0 ? 1.4 : 0)}`);
  }

  return sky(14, -72, [[50, -100, 0.9], [-30, -98, 0.7], [-90, -90, 0.8], [130, -100, 0.8], [210, -86, 0.7]]) +
    ridge([[-100, -40], [0, -36], [90, -41], [190, -37]], SPAN, 0, 'hills') +
    baobab(NAME, -120, -34, 26, 'tree-far', 'tree-far') + baobab(NAME, 190, -34, 30, 'tree-far', 'tree-far') +
    rect(LEFT, -34, RIGHT, 0, 'shrub') +
    baobab(NAME, 82, -28, 74, 'trunk', 'crown') +
    hut(-18, -30, 1.5) + hut(8, -31, 1.1) + hut(-46, -31, 1.1) +
    stroke(fence.join(''), 'trunk', 1) +
    ridge([[-80, -18], [10, -14], [100, -18], [200, -13]], SPAN, 0, 'ground') +
    cow(18, -16, 'bag') + cow(48, -14, 'van-white') + cow(-22, -13, 'trunk') +
    ridge([[-110, -6], [-20, -9], [70, -5], [160, -8], [240, -6]], SPAN, 0, 'ground-near') +
    palm(152, -20, 36, 5);
}

// a coffee bush heavy with red cherries
function coffeeBush(centerX, baseY, size) {
  const clumps = [[-9, -7, 9, 7], [8, -8, 10, 8], [0, -14, 10, 8], [-4, -4, 12, 6], [6, -3, 10, 5]]
    .map(([offsetX, offsetY, radiusX, radiusY], index) => `<ellipse cx="${num(centerX + offsetX * size)}" cy="${num(baseY + offsetY * size)}" rx="${num(radiusX * size)}" ry="${num(radiusY * size)}" style="fill:var(--scene-${index === 2 ? 'crown' : 'forest'})"/>`)
    .join('');
  const cherries = [[-12, -8], [-8, -4], [-5, -11], [1, -6], [3, -15], [8, -9], [12, -5], [-2, -18], [9, -16]]
    .map(([offsetX, offsetY]) => `M${num(centerX + (offsetX - 1.15) * size)} ${num(baseY + offsetY * size)}a${num(1.15 * size)} ${num(1.15 * size)} 0 1 0 ${num(2.3 * size)} 0a${num(1.15 * size)} ${num(1.15 * size)} 0 1 0 ${num(-2.3 * size)} 0`)
    .join('');

  // one path for all the cherries of a bush: the picture has a dozen bushes
  return clumps + path(cherries, 'bloom');
}

// Uíge: coffee bushes in fruit on the green hills of the north
function uige() {
  const farRidge = [[LEFT, -60], [-110, -70], [-30, -58], [50, -72], [130, -60], [210, -72], [RIGHT, -62]];
  const midRidge = [[LEFT, -40], [-90, -48], [0, -38], [80, -50], [160, -40], [240, -48], [RIGHT, -42]];

  return sky(96, -94, [[14, -102, 0.9], [44, -98, 0.7], [-60, -100, 0.8], [160, -102, 0.8]]) +
    ridge([[-120, -84], [-40, -74], [30, -86], [110, -76], [190, -86]], SPAN, 0, 'mesa') +
    ridge(farRidge.slice(1, -1), SPAN, 0, 'hills') +
    canopyRow(farRidge, 11, 5, 'crown') +
    // mist between the ridges
    `<rect x="${LEFT}" y="-56" width="${RIGHT - LEFT}" height="6" rx="3" style="fill:var(--scene-foam);opacity:.5"/>` +
    ridge(midRidge.slice(1, -1), SPAN, 0, 'hills-near') +
    roundTree(-64, -44, 34, 'forest') + roundTree(132, -46, 38, 'forest') + roundTree(214, -44, 30, 'forest') + roundTree(-140, -44, 30, 'forest') +
    coffeeBush(-30, -32, 0.7) + coffeeBush(96, -32, 0.7) +
    ridge([[-110, -20], [-20, -24], [70, -19], [160, -23], [240, -20]], SPAN, 0, 'shrub') +
    coffeeBush(12, -14, 1.25) + coffeeBush(66, -13, 1.35) + coffeeBush(-52, -13, 1.1) + coffeeBush(136, -13, 1.15) + coffeeBush(214, -13, 1.1);
}

// a porcelain rose: a tall stem, long leaves, a pink head of waxy bracts
function porcelainRose(baseX, baseY, height) {
  const top = baseY - height;

  return stroke(`M${baseX} ${baseY}V${top + 5}`, 'crown', 1.6) +
    `<ellipse cx="0" cy="${-height * 0.3}" rx="3.2" ry="${height * 0.3}" transform="translate(${baseX} ${baseY}) rotate(-26)" style="fill:var(--scene-forest)"/>` +
    `<ellipse cx="0" cy="${-height * 0.26}" rx="3" ry="${height * 0.26}" transform="translate(${baseX} ${baseY}) rotate(30)" style="fill:var(--scene-crown)"/>` +
    path(`M${baseX - 7} ${top + 6}Q${baseX - 4} ${top + 9} ${baseX} ${top + 7}Q${baseX + 4} ${top + 9} ${baseX + 7} ${top + 6}Q${baseX + 3} ${top + 3} ${baseX} ${top + 4}Q${baseX - 3} ${top + 3} ${baseX - 7} ${top + 6}Z`, 'bloom') +
    `<ellipse cx="${baseX}" cy="${top + 1}" rx="4.6" ry="6" style="fill:var(--scene-flamingo)"/>` +
    `<ellipse cx="${baseX}" cy="${top - 1}" rx="2.6" ry="3.6" style="fill:var(--scene-bloom)"/>`;
}

// N'dalatando: the clock tower over the market, porcelain roses in the gardens around it
function ndalatando() {
  const centerX = 46;
  const groundY = -18;
  const midRidge = [[LEFT, -50], [-110, -58], [-30, -48], [50, -60], [130, -50], [210, -60], [RIGHT, -52]];
  const arches = [18, 28, 58, 68]
    .map(left => `M${left} ${groundY}V${groundY - 7}A3.4 3.4 0 0 1 ${left + 6.8} ${groundY - 7}V${groundY}Z`)
    .join('');
  const market = rect(12, groundY - 14, 80, groundY, 'van-white') +
    path(`M9 ${groundY - 14}L14 ${groundY - 19}H78L83 ${groundY - 14}Z`, 'cloth') +
    path(arches, 'shadow');
  const tower = rect(centerX - 6.4, groundY - 52, centerX + 6.4, groundY, 'van-white') +
    rect(centerX + 2.6, groundY - 52, centerX + 6.4, groundY, 'shadow') +
    rect(centerX - 8, groundY - 54.4, centerX + 8, groundY - 52, 'hub', 0.6) +
    path(`M${centerX - 7.4} ${groundY - 54.4}L${centerX} ${groundY - 66}L${centerX + 7.4} ${groundY - 54.4}Z`, 'cloth') +
    circle(centerX, groundY - 42, 4.6, 'trim') + circle(centerX, groundY - 42, 3.7, 'van-white') +
    stroke(`M${centerX} ${groundY - 42}V${groundY - 44.8}M${centerX} ${groundY - 42}H${centerX + 2}`, 'trim', 0.8) +
    path(`M${centerX - 2.6} ${groundY}V${groundY - 8}A2.6 2.6 0 0 1 ${centerX + 2.6} ${groundY - 8}V${groundY}Z`, 'shadow') +
    rect(centerX - 1.4, groundY - 30, centerX + 1.4, groundY - 24, 'shadow', 1.4);

  return sky(98, -94, [[14, -102, 0.9], [-30, -98, 0.7], [-80, -100, 0.8], [160, -100, 0.8]]) +
    ridge([[-120, -76], [-40, -66], [30, -78], [110, -68], [190, -78]], SPAN, 0, 'mesa') +
    ridge(midRidge.slice(1, -1), SPAN, 0, 'hills') +
    canopyRow(midRidge, 11, 5, 'crown') +
    ridge([[-120, -24], [-40, -20], [40, -19], [120, -21], [210, -25]], SPAN, 0, 'hills-near') +
    roundTree(-30, groundY - 1, 36, 'forest') + roundTree(124, groundY - 1, 40, 'forest') + roundTree(-110, groundY - 2, 30, 'forest') + roundTree(208, groundY - 2, 32, 'forest') +
    market + tower +
    ridge([[-100, -8], [-20, -12], [60, -7], [140, -11], [220, -7]], SPAN, 0, 'shrub') +
    porcelainRose(0, -8, 26) + porcelainRose(-14, -6, 20) + porcelainRose(94, -8, 28) + porcelainRose(108, -6, 21) + porcelainRose(-70, -7, 24) + porcelainRose(168, -7, 24) + porcelainRose(182, -6, 19);
}

export const CITIES = {
  'luanda': luanda,
  'lubango': lubango,
  'malanje': malanje,
  'benguela': benguela,
  'lobito': lobito,
  'mocamedes': mocamedes,
  'mbanza-kongo': mbanzaKongo,
  'huambo': huambo,
  'cuito': cuito,
  'soyo': soyo,
  'caxito': caxito,
  'sumbe': sumbe,
  'porto-amboim': portoAmboim,
  'ondjiva': ondjiva,
  'uige': uige,
  'ndalatando': ndalatando,
};
