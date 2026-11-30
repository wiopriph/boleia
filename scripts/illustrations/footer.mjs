// The skyline above the footer of every page: the far layers of the road scene, mesas, hills and
// baobabs, standing on the footer's top edge.
import { SKYLINE, baobab, extentOf, farBaobabs, hills, mesas, scene, tileX } from './parts.mjs';


const NAME = 'skyline';
// a tile and its mirror image make one period: as a pattern it crosses a screen of any width
const TILES = [0, 1];
const PERIOD_LEFT = -60;
const PERIOD_WIDTH = 1040;
const REACH = 12000;
// (x, height, is mirrored): baobabs in front of the hills
const TREES = [[118, 58, false], [432, 44, true]];

export function footerSkyline() {
  const extent = extentOf(TILES);
  const trees = TILES
    .flatMap(tile => TREES.map(([positionX, height, isMirrored]) => baobab(NAME, tileX(tile, positionX), 0, height, 'tree-far', 'tree-far', tile % 2 === 0 ? isMirrored : !isMirrored)))
    .join('');
  // the contents of a pattern are placed from the corner of its tile
  const tile = `<pattern id="${NAME}-tile" patternUnits="userSpaceOnUse" x="${PERIOD_LEFT}" y="${-SKYLINE}" width="${PERIOD_WIDTH}" height="${SKYLINE}"><g transform="translate(${-PERIOD_LEFT} ${SKYLINE})">${mesas(extent, 0)}${hills(extent, 0)}${farBaobabs(NAME, extent)}${trees}</g></pattern>`;

  return scene(NAME, -SKYLINE, 0, `<defs>${tile}</defs><rect x="${-REACH}" y="${-SKYLINE}" width="${REACH * 2}" height="${SKYLINE}" fill="url(#${NAME}-tile)"/>`);
}
