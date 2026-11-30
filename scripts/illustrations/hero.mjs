// The home page hero: the mobile app's "search" scene, a candongueiro and a car on the road.
import { SKYLINE, beam, car, cloud, extentOf, ground, landscape, orb, road, scene, stars, van } from './parts.mjs';


const NAME = 'hero';
const VAN_X = 44;
const CAR_X = 218;
const DEPTH = 400;
// (left x, bottom y, width): the first two are the painter's, the rest fill wide screens
export const HERO_CLOUDS = [
  [-55, -192, 180], [291, -140, 150], [-330, -150, 130], [-610, -205, 170], [-900, -165, 140],
  [575, -200, 170], [800, -150, 120], [1080, -185, 160], [1350, -155, 130],
];
export const HERO_STARS = [
  [16, -199, 1, 0.6], [373, -209, 1, 0.6], [110, -136, 0.8, 0.5], [314, -133, 0.9, 0.55], [205, -248, 1.1, 0.7], [62, -282, 0.8, 0.5],
  [338, -292, 0.9, 0.6], [-90, -230, 1.2, 0.8], [-170, -150, 0.8, 0.5], [-250, -285, 0.9, 0.6], [-345, -215, 0.7, 0.45],
  [-440, -140, 1, 0.7], [-520, -262, 0.9, 0.55], [-640, -180, 0.8, 0.5], [-760, -240, 1.1, 0.7], [-880, -150, 0.7, 0.45],
  [-1010, -275, 0.9, 0.6], [470, -165, 0.9, 0.55], [545, -270, 1, 0.7], [660, -215, 0.8, 0.5],
  [760, -290, 0.7, 0.45], [880, -160, 1.1, 0.7], [990, -245, 0.9, 0.6], [1120, -185, 0.8, 0.5], [1260, -280, 1, 0.6],
];

export function heroScene() {
  const extent = extentOf([-2, -1, 0, 1, 2]);
  const speedLines = [[34, 10, -46], [24, 8, -34], [40, 12, -21]]
    .map(([from, to, lineY]) => `M${VAN_X - from} ${lineY}H${VAN_X - to}`)
    .join('');

  // the sun sits in the gap between the mesas
  return scene(NAME, -150, 110, stars(HERO_STARS) +
    orb(NAME, 214, -0.58 * SKYLINE - 4, 14) +
    HERO_CLOUDS.map(cloud).join('') +
    landscape(NAME, extent) +
    road(extent.left, extent.right) +
    ground(extent, DEPTH) +
    `<path d="${speedLines}" style="fill:none;stroke:var(--scene-speed-line);stroke-width:1.6;stroke-linecap:round"/>` +
    van(NAME, VAN_X) +
    beam(NAME, CAR_X + 117, -22) +
    car(NAME, CAR_X));
}
