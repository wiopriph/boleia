// "Nothing here yet", for an empty state (UiEmptyState): a signpost and luggage left on the verge.
import { outlined, rect, roundedPolygon, stroke } from './parts.mjs';
import { onVerge, roadSpot } from './spots.mjs';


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
  return roadSpot('empty', {
    orbX: 84,
    clouds: [[188, 46, 74], [24, 98, 44]],
    farBaobab: [58, 124, 24],
    nearBaobab: [262, 86],
    roadside: onVerge(138, signpost()) + onVerge(160, luggage()),
  });
}
