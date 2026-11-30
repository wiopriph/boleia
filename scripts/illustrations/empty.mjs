// "Nothing here yet": the road with no one on it, a signpost and luggage left at the roadside.
// Shown as a band on top of an empty state (UiEmptyState).
import { cloud, extentOf, ground, landscape, orb, outlined, rect, road, roundedPolygon, scene, stars, stroke } from './parts.mjs';


const NAME = 'empty';
const CLOUDS = [[30, -140, 110], [190, -154, 78], [-260, -136, 120], [560, -142, 110], [-560, -130, 100], [860, -138, 120]];
const STARS = [
  [30, -128, 0.9, 0.6], [112, -96, 0.8, 0.5], [176, -122, 1, 0.7], [262, -132, 0.8, 0.5], [352, -112, 0.9, 0.6],
  [-90, -120, 1, 0.7], [-220, -98, 0.8, 0.5], [-380, -126, 0.9, 0.6], [-520, -104, 0.8, 0.5],
  [470, -124, 0.9, 0.6], [600, -98, 1, 0.7], [760, -128, 0.8, 0.5], [900, -106, 0.9, 0.55],
];

// two boards on a post, one pointing each way, with dashes where the names would be
function signpost(postX, baseY) {
  const right = roundedPolygon([[postX - 3, -66], [postX + 31, -66], [postX + 38, -59.5], [postX + 31, -53], [postX - 3, -53]], [1.5, 1.5, 1, 1.5, 1.5]);
  const left = roundedPolygon([[postX + 3, -49], [postX - 29, -49], [postX - 36, -42.5], [postX - 29, -36], [postX + 3, -36]], [1.5, 1.5, 1, 1.5, 1.5]);

  return rect(postX - 1.4, -70, postX + 1.4, baseY, 'rack') +
    outlined(right, 'van-white', 'trim') +
    outlined(left, 'van-white', 'trim') +
    stroke(`M${postX + 4} -59.5H${postX + 24}M${postX - 22} -42.5H${postX - 5}`, 'trim', 1.8);
}

// a suitcase wrapped like the bundle on the candongueiro's roof, and a small bag next to it
function luggage(left, baseY) {
  return stroke(`M${left + 9} ${baseY - 20}V${baseY - 24.5}Q${left + 9} ${baseY - 26.5} ${left + 11} ${baseY - 26.5}H${left + 17}Q${left + 19} ${baseY - 26.5} ${left + 19} ${baseY - 24.5}V${baseY - 20}`, 'trim', 1.8) +
    rect(left, baseY - 20, left + 28, baseY, 'cloth', 3.5) +
    rect(left + 6.5, baseY - 20, left + 9, baseY, 'cloth-stripe') +
    rect(left + 19, baseY - 20, left + 21.5, baseY, 'cloth-stripe') +
    rect(left + 31, baseY - 11, left + 46, baseY, 'bag', 3) +
    rect(left + 37.5, baseY - 11, left + 39.5, baseY, 'rack');
}

export function emptyRoadScene() {
  // shown 176px high (0.77px per unit): three tiles cross the widest page
  const extent = extentOf([-1, 0, 1]);
  // on the near side of the road, so larger than what stands behind it
  const roadside = `<g transform="translate(176 15) scale(1.6)"><ellipse cx="22" cy="0.5" rx="40" ry="2.4" style="fill:var(--scene-shadow)"/>${signpost(0, 0)}${luggage(16, 0)}</g>`;

  return scene(NAME, -175, 55, stars(STARS) +
    orb(NAME, 298, -148, 14) +
    CLOUDS.map(cloud).join('') +
    landscape(NAME, extent) +
    road(extent.left, extent.right) +
    ground(extent, 200) +
    roadside);
}
