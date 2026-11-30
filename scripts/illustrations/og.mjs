// Background of the social images (OgImage/*.satori.vue), 1200 x 600: the sky fills the picture, the
// road with the candongueiro and the car runs along the bottom, right of the middle, so that the
// text keeps the top and the left. The build writes it with the day palette put in: the renderer
// of social images knows no CSS variables.
import { SKYLINE, baobabSymbol, car, cloud, extentOf, ground, landscape, orb, road, van } from './parts.mjs';


const NAME = 'og';
const WIDTH = 1200;
const HEIGHT = 600;
// px per unit, and where the road and the middle of the 393-wide scene sit in the picture
const SCALE = 1.5;
const ROAD_Y = 560;
const SCENE_CENTER_X = 800;

export function ogScene() {
  const extent = extentOf([-1, 0]);
  const left = 196.5 - SCENE_CENTER_X / SCALE;
  const top = -ROAD_Y / SCALE;
  const sky = `<linearGradient id="${NAME}-sky" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="0"><stop offset="0" style="stop-color:var(--scene-sky-top)"/><stop offset="1" style="stop-color:var(--scene-sky-horizon)"/></linearGradient><rect x="${left}" y="${top}" width="${WIDTH / SCALE}" height="${HEIGHT / SCALE}" fill="url(#${NAME}-sky)"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="${left} ${top} ${WIDTH / SCALE} ${HEIGHT / SCALE}"><defs>${baobabSymbol(NAME)}</defs>` +
    sky +
    orb(NAME, 214, -0.58 * SKYLINE - 4, 14) +
    cloud([300, -215, 150]) + cloud([10, -335, 100]) +
    landscape(NAME, extent) +
    road(extent.left, extent.right) +
    ground(extent, 100) +
    van(NAME, 44) +
    car(NAME, 218) +
    '</svg>\n';
}
