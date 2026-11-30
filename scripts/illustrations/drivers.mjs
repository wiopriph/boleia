// The hero of the page for drivers: the car at a roadside filling station, the cost a driver shares.
// The same frame as the home page hero, so the two pages are laid out by one component (UiHero).
import { HERO_CLOUDS, HERO_STARS } from './hero.mjs';
import { ROAD_BOTTOM, ROAD_TOP, SKYLINE, beam, car, cloud, extentOf, ground, landscape, orb, outlined, path, rect, road, roundedPolygon, scene, stars, stroke } from './parts.mjs';


const NAME = 'fuel';
const CAR_X = 56;
const DEPTH = 400;
// the canopy over the car and the two lamps under it
const ROOF = { left: 34, right: 196, top: -88, bottom: -78 };
const LAMPS = [84, 136];

// the price board on a pole: a drop and a line where the price would be
function totem(poleX) {
  const board = roundedPolygon([[poleX - 12.5, -102], [poleX + 12.5, -102], [poleX + 12.5, -72], [poleX - 12.5, -72]], [3, 3, 3, 3]);
  const drop = `M${poleX} -97C${poleX + 3.5} -92 ${poleX + 5} -89.5 ${poleX + 5} -87A5 5 0 0 1 ${poleX - 5} -87C${poleX - 5} -89.5 ${poleX - 3.5} -92 ${poleX} -97Z`;

  return rect(poleX - 1.3, -74, poleX + 1.3, ROAD_TOP, 'rack') +
    outlined(board, 'van-white', 'trim') +
    path(drop, 'car') +
    stroke(`M${poleX - 6.5} -77.5H${poleX + 6.5}`, 'trim', 1.6);
}

function pump(left) {
  return rect(left - 2, ROAD_TOP - 4, left + 16, ROAD_TOP, 'trim', 1) +
    rect(left, -60, left + 14, ROAD_TOP - 4, 'van-white', 2) +
    rect(left + 2.5, -56, left + 11.5, -48, 'glass', 1) +
    rect(left, -44, left + 14, -41, 'car');
}

function canopy() {
  const pillars = rect(ROOF.left + 12, ROOF.bottom, ROOF.left + 16, ROAD_TOP, 'trim') + rect(ROOF.right - 16, ROOF.bottom, ROOF.right - 12, ROAD_TOP, 'trim');
  const lamps = LAMPS.map(left => rect(left, ROOF.bottom, left + 12, ROOF.bottom + 1.6, 'headlight', 0.8)).join('');

  return pillars +
    rect(ROOF.left, ROOF.top, ROOF.right, ROOF.bottom, 'van-blue', 2.5) +
    rect(ROOF.left + 2, ROOF.bottom - 4.4, ROOF.right - 2, ROOF.bottom - 1.8, 'van-white', 1.2) +
    lamps;
}

// at night the lamps light the forecourt
function lampLight() {
  const cones = LAMPS.map(left => `M${left} ${ROOF.bottom + 1.6}H${left + 12}L${left + 28} ${ROAD_BOTTOM}H${left - 16}Z`).join('');

  return `<linearGradient id="${NAME}-lamp" gradientUnits="userSpaceOnUse" x1="0" y1="${ROOF.bottom}" x2="0" y2="${ROAD_BOTTOM}"><stop offset="0" style="stop-color:var(--scene-headlight);stop-opacity:.24"/><stop offset="1" style="stop-color:var(--scene-headlight);stop-opacity:0"/></linearGradient><path class="scene-night" d="${cones}" fill="url(#${NAME}-lamp)"/>`;
}

export function fuelStationScene() {
  const extent = extentOf([-2, -1, 0, 1, 2]);
  const hose = stroke(`M${CAR_X + 20} -52C${CAR_X + 32} -52 ${CAR_X + 36} -36 ${CAR_X + 24} -29`, 'tyre', 1.6) + rect(CAR_X + 17, -31, CAR_X + 24, -27, 'trim', 1);

  // the small baobab of the middle tile would stand where the price board is
  return scene(NAME, -150, 110, stars(HERO_STARS) +
    // in the gap between the mesas, clear of the canopy
    orb(NAME, 226, -0.58 * SKYLINE - 4, 14) +
    HERO_CLOUDS.map(cloud).join('') +
    landscape(NAME, extent, (tile, index) => tile !== 0 || index !== 0) +
    totem(18) +
    pump(CAR_X + 6) +
    canopy() +
    road(extent.left, extent.right) +
    ground(extent, DEPTH) +
    beam(NAME, CAR_X + 117, -22) +
    car(NAME, CAR_X) +
    hose +
    lampLight());
}
