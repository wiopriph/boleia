// The spots of the help pages (app/pages/[slug].vue), one per page: what the page is about, told
// with things that stand by the road. Every piece is drawn around its own foot (0, 0).
import { car, circle, outlined, path, rect, roundedPolygon, stroke } from './parts.mjs';
import { LANE_Y, VERGE_Y, onRoad, onVerge, roadSpot } from './spots.mjs';


function post(height, color = 'rack') {
  return rect(-1.4, -height, 1.4, 0, color);
}

// /seguranca: a sign with a shield and a tick
function shieldSign() {
  return post(34) +
    outlined('M0 -67L15.5 -61.5V-48.5C15.5 -39 8.5 -32.5 0 -29.5C-8.5 -32.5 -15.5 -39 -15.5 -48.5V-61.5Z', 'car', 'car-shade', 1.6) +
    stroke('M-6.5 -48.5L-1.8 -43.5L7 -54', 'van-white', 3);
}

// a street lamp that reaches over the road to the left
function lamp() {
  return post(54, 'trim') +
    stroke('M0 -53C0 -60 -5 -62 -16 -62', 'trim', 2.4) +
    rect(-29, -63.8, -14, -60.6, 'trim', 1.5) +
    rect(-27.5, -60.6, -15.5, -59.2, 'headlight', 0.7);
}

// at night the lamp lights the road under it; drawn in the units of the spot
function lampLight(name, postX) {
  const left = postX - 27.5 * 1.25;
  const right = postX - 15.5 * 1.25;
  const top = VERGE_Y - 59.2 * 1.25;
  const bottom = LANE_Y + 5;

  return `<linearGradient id="${name}-lamp" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="${bottom}"><stop offset="0" style="stop-color:var(--scene-headlight);stop-opacity:.3"/><stop offset="1" style="stop-color:var(--scene-headlight);stop-opacity:0"/></linearGradient><path class="scene-night" d="M${left} ${top}H${right}L${right + 30} ${bottom}H${left - 30}Z" fill="url(#${name}-lamp)"/>`;
}

export function safetySpot() {
  const name = 'safe';
  const lampX = 236;

  return roadSpot(name, {
    orbX: 150,
    clouds: [[250, 38, 52]],
    farBaobab: [284, 124, 26],
    roadside: onVerge(50, shieldSign()) + onVerge(lampX, lamp()),
    traffic: onRoad(car(name, 88)) + lampLight(name, lampX),
  });
}

// /pagamentos-e-reembolsos: the payment locked in the phone until the trip is over
function phone() {
  return rect(-17, -64, 17, 0, 'trim', 5.5) +
    rect(-14, -60.5, 14, -3.5, 'van-white', 3) +
    stroke('M-4.6 -39V-43.5A4.6 4.6 0 0 1 4.6 -43.5V-39', 'trim', 2.2) +
    rect(-8, -39, 8, -26.5, 'car', 2.2) +
    circle(0, -33, 1.7, 'van-white') +
    [-9, -3, 3, 9].map(offset => circle(offset, -14.5, 1.7, 'trim')).join('');
}

function coins() {
  const stack = (left, count) => Array.from({ length: count }, (unused, index) => rect(left, -4.6 * (index + 1) + 0.7, left + 19, -4.6 * index, 'cloth-stripe', 2)).join('');

  return stack(0, 4) + stack(22, 2);
}

function finishFlag() {
  const squares = [];

  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 5; column += 1) {
      if ((row + column) % 2 === 0) {
        squares.push(`M${1.4 + column * 6} ${-68 + row * 5}h6v5h-6Z`);
      }
    }
  }

  return post(70) +
    outlined('M1.4 -68H31.4V-48H1.4Z', 'van-white', 'trim', 1.2) +
    path(squares.join(''), 'trim');
}

export function paymentsSpot() {
  return roadSpot('pay', {
    orbX: 182,
    clouds: [[18, 40, 46], [262, 36, 46]],
    isMirrored: true,
    nearBaobab: [44, 70],
    roadside: onVerge(114, phone()) + onVerge(144, coins()) + onVerge(232, finishFlag()),
  });
}

// /regras: three road signs
function prohibitionSign() {
  return post(46) + circle(0, -58, 13.5, 'taillight') + circle(0, -58, 9, 'van-white');
}

function warningSign() {
  return post(50) +
    `<path d="M0 -77L15.5 -51H-15.5Z" style="fill:var(--scene-van-white);stroke:var(--scene-taillight);stroke-width:3.4;stroke-linejoin:round"/>` +
    stroke('M0 -68V-60', 'trim', 2.6) +
    circle(0, -55.4, 1.5, 'trim');
}

function mandatorySign() {
  return post(40) +
    circle(0, -52, 13.5, 'car') +
    stroke('M0 -45V-59M-5.2 -54L0 -59.4L5.2 -54', 'van-white', 2.8);
}

export function rulesSpot() {
  return roadSpot('rules', {
    orbX: 46,
    clouds: [[200, 34, 58]],
    farBaobab: [36, 126, 22],
    nearBaobab: [270, 80],
    roadside: onVerge(92, prohibitionSign()) + onVerge(146, warningSign()) + onVerge(200, mandatorySign()),
  });
}

// /faq: a sign with a question mark next to a signpost
function questionSign() {
  return post(44) +
    rect(-15, -74, 15, -44, 'car', 4) +
    stroke('M-4.4 -63A4.4 4.4 0 1 1 0 -58.6V-56', 'van-white', 3) +
    circle(0, -50.4, 1.9, 'van-white');
}

function signpost() {
  const board = (top, direction, length) => outlined(roundedPolygon(
    [[-3 * direction, top], [length * direction, top], [(length + 7) * direction, top + 6.5], [length * direction, top + 13], [-3 * direction, top + 13]],
    [1.5, 1.5, 1, 1.5, 1.5],
  ), 'van-white', 'trim') + stroke(`M${5 * direction} ${top + 6.5}H${(length - 7) * direction}`, 'trim', 1.8);

  return post(72) + board(-68, 1, 30) + board(-52, -1, 26) + board(-36, 1, 22);
}

export function faqSpot() {
  return roadSpot('ask', {
    orbX: 270,
    clouds: [[160, 36, 48]],
    isMirrored: true,
    nearBaobab: [48, 76],
    roadside: onVerge(132, questionSign(), 1.35) + onVerge(212, signpost(), 1.1),
  });
}

// /contactos: a mailbox with its flag up and a letter in the door
function mailbox() {
  const letter = '<g transform="translate(25 -42) rotate(-10)">' +
    outlined('M-9 -6.5H9V6.5H-9Z', 'van-white', 'trim', 1.2) +
    stroke('M-9 -6.5L0 1L9 -6.5', 'trim', 1.2) +
    '</g>';

  return post(32, 'trunk') +
    letter +
    rect(4.6, -63, 6.2, -44, 'taillight') +
    rect(6.2, -63, 14, -57, 'taillight', 1) +
    path('M-21 -30V-44Q-21 -53 -12 -53H21V-30Z', 'car') +
    rect(17.5, -53, 21, -30, 'car-shade') +
    rect(-21, -33, 21, -30, 'car-shade');
}

export function contactsSpot() {
  return roadSpot('mail', {
    orbX: 66,
    clouds: [[252, 42, 50]],
    farBaobab: [282, 124, 24],
    nearBaobab: [204, 96],
    roadside: onVerge(116, mailbox()),
  });
}
