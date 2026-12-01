// The road of a route page (BoleiasPostcard): it lies over the landscapes of the two cities, which
// come from the sprite, and the car drives from one to the other. Same box as the postcard.
import { ROAD_BOTTOM, beam, car, road } from './parts.mjs';


const NAME = 'journey';
export const POSTCARD_WIDTH = 300;
export const POSTCARD_HEIGHT = 112;
// the road and the car of the big scenes, brought down to the scale of a landscape
const SCALE = 0.42;

export function journeyRoad() {
  const width = POSTCARD_WIDTH / SCALE;
  const carX = width / 2 - 59;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${-POSTCARD_HEIGHT} ${POSTCARD_WIDTH} ${POSTCARD_HEIGHT}" preserveAspectRatio="xMidYMax meet" focusable="false">` +
    `<g transform="translate(0 ${-ROAD_BOTTOM * SCALE}) scale(${SCALE})">${road(-48, Math.ceil(width) + 48)}${beam(NAME, carX + 117, -22)}${car(NAME, carX)}</g></svg>\n`;
}
