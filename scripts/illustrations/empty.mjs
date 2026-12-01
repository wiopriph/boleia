// "Nothing here": a signpost and luggage left on the verge for an empty list (UiEmptyState), the car
// driving off from the stop for a trip that is no longer there (TripUnavailable).
import { stopSign } from './account.mjs';
import { car, outlined, rect, roundedPolygon, stroke } from './parts.mjs';
import { onRoad, onVerge, roadSpot } from './spots.mjs';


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

// the car has left the stop: it is at the far end of the road, dust settling behind it
export function tripGoneScene() {
  const name = 'gone';
  const carX = 188;
  const dust = [[carX - 12, -7, 7, 0.7], [carX - 32, -11, 9.5, 0.5], [carX - 58, -15, 11.5, 0.32], [carX - 88, -19, 12.5, 0.18]]
    .map(([centerX, centerY, radius, opacity]) => `<circle cx="${centerX}" cy="${centerY}" r="${radius}" opacity="${opacity}" style="fill:var(--scene-smoke)"/>`)
    .join('');
  const speed = stroke(`M${carX - 44} -34H${carX - 14}M${carX - 56} -25H${carX - 22}`, 'speed-line', 1.6);

  return roadSpot(name, {
    orbX: 150,
    clouds: [[222, 40, 56]],
    nearBaobab: [26, 60],
    roadside: onVerge(72, stopSign()),
    traffic: onRoad(dust + speed + car(name, carX)),
  });
}
