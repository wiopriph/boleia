// What every spot shares: an island of ground with a short piece of road, hills and a mesa behind
// it, the sun or the moon above. A spot adds its own objects on the far verge and on the road.
import { baobab, cloud, orb, path, rect, roundedPolygon, spot, stars } from './parts.mjs';


export const SPOT_WIDTH = 320;
export const SPOT_HEIGHT = 196;
// where the far verge meets the road: what stands there is drawn before the road
export const VERGE_Y = 132;
// the baseline of a vehicle that stands on the road
export const LANE_Y = VERGE_Y + 10;

const STARS = [[30, 40, 1, 0.7], [128, 22, 0.8, 0.5], [176, 56, 0.9, 0.6], [286, 30, 1, 0.7], [250, 70, 0.8, 0.5], [54, 84, 0.8, 0.5]];

function mirrored(body) {
  return `<g transform="translate(${SPOT_WIDTH} 0) scale(-1 1)">${body}</g>`;
}

// a piece drawn around its own foot (0, 0), placed on the far verge
export function onVerge(positionX, body, scale = 1.25) {
  return `<g transform="translate(${positionX} ${VERGE_Y}) scale(${scale})">${body}</g>`;
}

// a vehicle or a light drawn in the units of a scene (y up from the road), placed on the road
export function onRoad(body) {
  return `<g transform="translate(0 ${LANE_Y})">${body}</g>`;
}

function island() {
  return path('M12 144H308C302 170 250 184 160 184C70 184 18 170 12 144Z', 'ground') +
    path('M44 162C84 154 130 168 180 162C222 157 260 164 282 160C258 177 218 184 160 184C102 184 64 177 44 162Z', 'ground-near');
}

function roadPiece() {
  return rect(10, VERGE_Y - 2, 310, VERGE_Y + 15, 'road', 5) +
    rect(14, VERGE_Y - 2, 306, VERGE_Y - 0.8, 'road-edge') +
    `<path d="M22 ${VERGE_Y + 6.5}H298" style="fill:none;stroke:var(--scene-road-line);stroke-width:1.8;stroke-dasharray:13 11"/>`;
}

// `orbX` and `clouds` set the sky, `isMirrored` puts the mesa on the right, `farBaobab` is [x, y, height],
// `nearBaobab` is [x, height]; `roadside` stands on the far verge, `traffic` on the road
export function roadSpot(name, { orbX, clouds, isMirrored = false, farBaobab, nearBaobab, roadside = '', traffic = '' }) {
  const mesa = path(roundedPolygon([[62, 132], [80, 82], [148, 82], [166, 104], [216, 104], [232, 132]], [0, 9, 9, 9, 9, 0]), 'mesa');
  const farHills = path('M22 134C60 108 108 114 150 120C200 126 252 106 298 134Z', 'hills');
  const nearHills = path('M16 136C70 120 120 126 160 124C210 122 262 118 304 136Z', 'hills-near');
  const flip = isMirrored ? mirrored : body => body;

  return spot(name, SPOT_WIDTH, SPOT_HEIGHT, stars(STARS) +
    orb(name, orbX, 50, 13) +
    clouds.map(cloud).join('') +
    flip(mesa + farHills) +
    (farBaobab ? baobab(name, farBaobab[0], farBaobab[1], farBaobab[2], 'tree-far', 'tree-far') : '') +
    flip(nearHills) +
    (nearBaobab ? baobab(name, nearBaobab[0], VERGE_Y - 4, nearBaobab[1], 'trunk', 'crown') : '') +
    roadside +
    island() +
    roadPiece() +
    traffic);
}
