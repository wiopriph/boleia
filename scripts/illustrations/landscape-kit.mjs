// What the pictures of the sprite share (regions in landscapes.mjs, cities in cities.mjs): the box,
// the sky and the trees. A picture is 112 units high and drawn from LEFT to RIGHT around x = 48.
import { circle, num, rect, stroke } from './parts.mjs';


export const NAME = 'landscape';
export const LEFT = -200;
export const RIGHT = 296;
export const TOP = -112;
export const SPAN = { left: LEFT, right: RIGHT };
// the road and the car of the big scenes, brought down to the scale of a landscape
export const ROAD_SCALE = 0.42;

export function byDay(content) {
  return `<g style="opacity:var(--scene-day-opacity)">${content}</g>`;
}

export function byNight(content) {
  return `<g style="opacity:var(--scene-night-opacity)">${content}</g>`;
}

// (x, y) of the sun or the moon, then the stars as (x, y, radius)
export function sky(orbX, orbY, starList) {
  const starDots = starList.map(([positionX, positionY, radius]) => circle(positionX, positionY, radius, 'star')).join('');
  const sun = `<circle cx="${orbX}" cy="${orbY}" r="17" style="fill:var(--scene-orb-glow);opacity:.35"/>${circle(orbX, orbY, 8, 'orb')}`;

  return `<rect x="${LEFT}" y="${TOP}" width="${RIGHT - LEFT}" height="${-TOP}" fill="url(#${NAME}-sky)"/>` +
    byNight(`${starDots}<use href="#${NAME}-moon" transform="translate(${orbX} ${orbY})"/>`) +
    byDay(sun);
}

export function palm(baseX, baseY, height, lean) {
  const topX = baseX + lean;
  const topY = baseY - height;
  const fronds = [[-17, -1], [-13, -10], [-3, -14], [9, -12], [16, -3], [12, 7], [-11, 8]]
    .map(([reachX, reachY]) => `M${topX} ${topY}Q${num(topX + reachX * 0.5)} ${num(topY + Math.min(reachY, 0) - 7)} ${topX + reachX} ${topY + reachY}`)
    .join('');

  return stroke(`M${baseX} ${baseY}Q${num(baseX + lean * 0.1)} ${num(baseY - height * 0.6)} ${topX} ${topY}`, 'trunk', 3) + stroke(fronds, 'crown', 3.2);
}

export function roundTree(baseX, baseY, height, canopy = 'crown') {
  return rect(baseX - 1.1, baseY - height * 0.6, baseX + 1.1, baseY, 'trunk') +
    `<ellipse cx="${baseX}" cy="${num(baseY - height * 0.72)}" rx="${num(height * 0.36)}" ry="${num(height * 0.34)}" style="fill:var(--scene-${canopy})"/>`;
}

// tree tops along a ridge given as (x, y) points
export function canopyRow(points, step, radius, color) {
  let dots = '';
  let index = 0;

  for (let positionX = LEFT; positionX <= RIGHT; positionX += step) {
    const next = points.findIndex(point => point[0] >= positionX);
    const from = points[Math.max(next - 1, 0)];
    const to = points[Math.max(next, 0)];
    const share = to[0] === from[0] ? 0 : (positionX - from[0]) / (to[0] - from[0]);

    dots += circle(positionX, from[1] + (to[1] - from[1]) * share - 1, radius + (index % 3), color);
    index += 1;
  }

  return dots;
}
