// "Nothing here yet", for an empty state (UiEmptyState): an island of ground with a short piece of
// road, a signpost and luggage left on the verge.
import { baobab, cloud, orb, outlined, path, rect, roundedPolygon, spot, stars, stroke } from './parts.mjs';


const NAME = 'empty';
const WIDTH = 320;
const HEIGHT = 196;
// where the far verge meets the road: what stands there is drawn before the road
const VERGE_Y = 132;

// two boards on a post, one pointing each way, with dashes where the names would be; the foot of the post is (0, 0)
function signpost() {
  const right = roundedPolygon([[-3, -66], [31, -66], [38, -59.5], [31, -53], [-3, -53]], [1.5, 1.5, 1, 1.5, 1.5]);
  const left = roundedPolygon([[3, -49], [-29, -49], [-36, -42.5], [-29, -36], [3, -36]], [1.5, 1.5, 1, 1.5, 1.5]);

  return rect(-1.4, -70, 1.4, 0, 'rack') +
    outlined(right, 'van-white', 'trim') +
    outlined(left, 'van-white', 'trim') +
    stroke('M4 -59.5H24M-22 -42.5H-5', 'trim', 1.8);
}

// a suitcase wrapped like the bundle on the candongueiro's roof, and a small bag next to it
function luggage() {
  return stroke('M9 -20V-24.5Q9 -26.5 11 -26.5H17Q19 -26.5 19 -24.5V-20', 'trim', 1.8) +
    rect(0, -20, 28, 0, 'cloth', 3.5) +
    rect(6.5, -20, 9, 0, 'cloth-stripe') +
    rect(19, -20, 21.5, 0, 'cloth-stripe') +
    rect(31, -11, 46, 0, 'bag', 3) +
    rect(37.5, -11, 39.5, 0, 'rack');
}

export function emptyRoadScene() {
  const sky = stars([[30, 40, 1, 0.7], [128, 22, 0.8, 0.5], [176, 56, 0.9, 0.6], [286, 30, 1, 0.7], [250, 70, 0.8, 0.5], [54, 84, 0.8, 0.5]]) +
    orb(NAME, 84, 50, 13) +
    cloud([188, 46, 74]) +
    cloud([24, 98, 44]);
  const backdrop = path(roundedPolygon([[62, 132], [80, 82], [148, 82], [166, 104], [216, 104], [232, 132]], [0, 9, 9, 9, 9, 0]), 'mesa') +
    path('M22 134C60 108 108 114 150 120C200 126 252 106 298 134Z', 'hills') +
    baobab(NAME, 58, 124, 24, 'tree-far', 'tree-far') +
    path('M16 136C70 120 120 126 160 124C210 122 262 118 304 136Z', 'hills-near') +
    baobab(NAME, 262, 128, 86, 'trunk', 'crown');
  const roadside = `<g transform="translate(138 ${VERGE_Y}) scale(1.25)">${signpost()}</g><g transform="translate(160 ${VERGE_Y}) scale(1.25)">${luggage()}</g>`;
  const island = path('M12 144H308C302 170 250 184 160 184C70 184 18 170 12 144Z', 'ground') +
    path('M44 162C84 154 130 168 180 162C222 157 260 164 282 160C258 177 218 184 160 184C102 184 64 177 44 162Z', 'ground-near');
  const roadPiece = rect(10, VERGE_Y - 2, 310, VERGE_Y + 15, 'road', 5) +
    rect(14, VERGE_Y - 2, 306, VERGE_Y - 0.8, 'road-edge') +
    `<path d="M22 ${VERGE_Y + 6.5}H298" style="fill:none;stroke:var(--scene-road-line);stroke-width:1.8;stroke-dasharray:13 11"/>`;

  return spot(NAME, WIDTH, HEIGHT, sky + backdrop + roadside + island + roadPiece);
}
