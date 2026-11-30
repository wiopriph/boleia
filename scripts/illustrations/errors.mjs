// The error page: the road ends at a barrier (404), or the car has broken down (anything else).
// Both fill the bottom of the screen; the sky above them is the page itself.
import { ROAD_BOTTOM, ROAD_TOP, SKYLINE, beam, car, circle, cloud, extentOf, ground, landscape, orb, path, rect, road, scene, stars, stroke } from './parts.mjs';


const VIEW_TOP = -150;
const VIEW_BOTTOM = 60;
const DEPTH = 400;
const CLOUDS = [[-70, -165, 150], [262, -190, 120], [-420, -175, 160], [620, -170, 150], [900, -190, 140], [-800, -185, 150]];
// the page is all sky: the stars go up to the top of a tall screen
const STARS = [
  [20, -180, 1, 0.6], [96, -262, 0.8, 0.5], [176, -205, 1.1, 0.7], [240, -330, 0.9, 0.55], [362, -240, 1, 0.6], [300, -420, 0.8, 0.5],
  [58, -390, 1, 0.65], [140, -480, 0.8, 0.45], [340, -545, 1, 0.6], [30, -590, 0.9, 0.55], [215, -640, 0.8, 0.5], [120, -720, 1, 0.6],
  [-80, -230, 1.2, 0.8], [-190, -340, 0.9, 0.6], [-300, -200, 0.8, 0.5], [-420, -460, 1, 0.7], [-560, -280, 0.9, 0.55], [-700, -390, 0.8, 0.5],
  [-860, -220, 1.1, 0.7], [-1000, -520, 0.9, 0.6], [470, -300, 0.9, 0.55], [560, -210, 1, 0.7], [680, -440, 0.8, 0.5], [800, -260, 1.1, 0.7],
  [930, -370, 0.9, 0.6], [1080, -230, 0.8, 0.5], [1240, -480, 1, 0.6], [-140, -560, 0.8, 0.5], [520, -600, 0.9, 0.55], [-520, -640, 0.8, 0.45],
];
// in the gap between the mesas, as in the hero
const ORB = [214, -0.58 * SKYLINE - 4, 14];

function sky(name) {
  return stars(STARS) + orb(name, ORB[0], ORB[1], ORB[2]) + CLOUDS.map(cloud).join('');
}

function cone(centerX, baseY) {
  return path(`M${centerX - 4.5} ${baseY}L${centerX - 1.2} ${baseY - 12}Q${centerX} ${baseY - 13.2} ${centerX + 1.2} ${baseY - 12}L${centerX + 4.5} ${baseY}Z`, 'cloth') +
    path(`M${centerX - 3.1} ${baseY - 5}L${centerX - 2.4} ${baseY - 7.6}H${centerX + 2.4}L${centerX + 3.1} ${baseY - 5}Z`, 'van-white') +
    rect(centerX - 6.5, baseY - 1.2, centerX + 6.5, baseY + 0.8, 'cloth', 0.6);
}

// red and white board on two posts across the end of the road
function barrier(name, left, right) {
  const top = -27;
  const bottom = -15;
  const stripes = [];

  for (let start = left + 8; start < right + 12; start += 13) {
    stripes.push(`M${start} ${top}H${start + 6.5}L${start - 5.5} ${bottom}H${start - 12}Z`);
  }

  return rect(left + 6, top, left + 8.5, 5, 'trim') +
    rect(right - 8.5, top, right - 6, 5, 'trim') +
    `<clipPath id="${name}-board"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" rx="2"/></clipPath>` +
    rect(left, top, right, bottom, 'van-white', 2) +
    `<g clip-path="url(#${name}-board)">${path(stripes.join(''), 'taillight')}</g>`;
}

// a road sign that reads 404: the plate is drawn 36 x 22 around its own centre and scaled up
function sign(postX) {
  const plateY = -72;
  const four = start => `M${start + 5} -5.5V5.5M${start + 5} -5.5L${start} 2H${start + 7.5}`;
  const zero = start => `M${start} -2A3.5 3.5 0 0 1 ${start + 7} -2V2A3.5 3.5 0 0 1 ${start} 2Z`;

  return rect(postX - 1.3, plateY, postX + 1.3, 6, 'rack') +
    `<g transform="translate(${postX} ${plateY}) scale(1.35)">` +
    rect(-19.2, -12.2, 19.2, 12.2, 'trim', 4) +
    rect(-18, -11, 18, 11, 'van-white', 3) +
    stroke(four(-13.5) + zero(-3.5) + four(6), 'trim', 2.2) +
    '</g>';
}

export function notFoundScene() {
  const name = 'lost';
  const extent = extentOf([-2, -1, 0, 1, 2]);
  const roadEnd = 262;
  const carX = 106;

  // the big baobab of the middle tile would stand where the sign is
  return scene(name, VIEW_TOP, VIEW_BOTTOM, sky(name) +
    landscape(name, extent, (tile, index) => tile !== 0 || index !== 1) +
    road(extent.left, roadEnd) +
    rect(roadEnd, ROAD_TOP, extent.right, ROAD_BOTTOM, 'ground') +
    ground(extent, DEPTH) +
    barrier(name, roadEnd + 6, roadEnd + 66) +
    sign(352) +
    cone(roadEnd - 14, 3) +
    cone(roadEnd + 78, 4) +
    beam(name, carX + 117, -22) +
    car(name, carX));
}

export function brokenScene() {
  const name = 'broken';
  const extent = extentOf([-2, -1, 0, 1, 2]);
  const carX = 150;
  const smoke = [[104, -62, 5, 0.9], [111, -75, 7.5, 0.75], [103, -92, 10, 0.55], [114, -112, 12.5, 0.35]]
    .map(([offset, centerY, radius, opacity]) => `<circle cx="${carX + offset}" cy="${centerY}" r="${radius}" opacity="${opacity}" style="fill:var(--scene-smoke)"/>`)
    .join('');
  // the warning triangle stands on the road behind the car
  const triangle = `<path d="M${carX - 50} 2L${carX - 34} 2L${carX - 42} -12Z" style="fill:var(--scene-van-white);stroke:var(--scene-taillight);stroke-width:2.4;stroke-linejoin:round"/>`;

  return scene(name, VIEW_TOP, VIEW_BOTTOM, sky(name) +
    landscape(name, extent) +
    road(extent.left, extent.right) +
    ground(extent, DEPTH) +
    triangle +
    car(name, carX, { hasPeople: false, isBonnetOpen: true }) +
    smoke +
    circle(carX + 104, -31, 2.2, 'tyre'));
}
