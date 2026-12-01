// The spots of the empty lists in the account, one per screen: nothing booked, nothing published,
// nobody wrote, nothing happened. Every piece is drawn around its own foot (0, 0).
import { car, circle, outlined, path, rect, roundedPolygon, stroke } from './parts.mjs';
import { onRoad, onVerge, roadSpot } from './spots.mjs';


// a roadside stop: a roof on two posts, a bench with a bag left on it
function shelter() {
  return rect(-23, -46, -21, 0, 'trim') + rect(21, -46, 23, 0, 'trim') +
    rect(-21, -40, 21, -15, 'glass', 1) +
    rect(-28, -51, 28, -45, 'van-blue', 2.4) +
    rect(-26, -48.4, 26, -46.6, 'van-white', 0.9) +
    rect(-16, -13, 16, -10.4, 'bag', 1) +
    rect(-13, -10.4, -11, 0, 'trim') + rect(11, -10.4, 13, 0, 'trim') +
    stroke('M-6 -19V-22Q-6 -23.6 -4.4 -23.6H-0.6Q1 -23.6 1 -22V-19', 'trim', 1.4) +
    rect(-9, -19, 4, -13, 'cloth', 2) +
    rect(-5.4, -19, -3.8, -13, 'cloth-stripe');
}

// the sign of the stop: a blue plate with a white car on it
export function stopSign() {
  return rect(-1.3, -56, 1.3, 0, 'rack') +
    rect(-11, -62, 11, -42, 'car', 3) +
    path('M-6.4 -48.6V-51.6L-3.6 -52.2L-1.6 -55.4H3L5 -52.2L6.6 -51.6V-48.6Z', 'van-white') +
    circle(-3.4, -48.4, 1.5, 'van-white') + circle(3.6, -48.4, 1.5, 'van-white');
}

export function bookingsSpot() {
  return roadSpot('bookings', {
    orbX: 44,
    clouds: [[206, 38, 54]],
    isMirrored: true,
    farBaobab: [56, 126, 22],
    nearBaobab: [268, 70],
    roadside: onVerge(126, shelter()) + onVerge(190, stopSign()),
  });
}

// the car parked in the shade of a baobab, nobody inside
export function tripsSpot() {
  const name = 'trips';

  return roadSpot(name, {
    orbX: 58,
    clouds: [[226, 44, 56]],
    farBaobab: [282, 124, 24],
    nearBaobab: [146, 104],
    traffic: onRoad(car(name, 104, { hasPeople: false })),
  });
}

// a speech bubble on a post: a board with its tail to one side and three dots where the words would be
function bubbleSign(height, direction, fill, ink) {
  const top = -height;
  const board = roundedPolygon(
    [[-19, top], [19, top], [19, top + 22], [4 * direction, top + 22], [10 * direction, top + 29], [-4 * direction, top + 22], [-19, top + 22]],
    [5, 5, 5, 0.6, 0.6, 0.6, 5],
  );

  return rect(-1.3, top + 22, 1.3, 0, 'rack') +
    outlined(board, fill, 'trim') +
    [-8, 0, 8].map(offset => circle(offset, top + 11, 2, ink)).join('');
}

export function messagesSpot() {
  return roadSpot('messages', {
    orbX: 206,
    clouds: [[30, 44, 50]],
    isMirrored: true,
    farBaobab: [44, 124, 22],
    nearBaobab: [258, 64],
    roadside: onVerge(112, bubbleSign(62, 1, 'van-white', 'trim')) + onVerge(178, bubbleSign(46, -1, 'car', 'van-white')),
  });
}

// a bell on a bracket, hanging still
function bell() {
  return rect(-1.4, -62, 1.4, 0, 'rack') +
    stroke('M0 -60H18', 'rack', 2.4) +
    stroke('M0 -50L10 -60', 'rack', 1.4) +
    stroke('M18 -60V-56', 'trim', 1.2) +
    path('M18 -57C12.4 -57 10.4 -52 10.4 -46.4C10.4 -43 9 -41 7 -39.4H29C27 -41 25.6 -43 25.6 -46.4C25.6 -52 23.6 -57 18 -57Z', 'cloth-stripe') +
    rect(6.4, -39.8, 29.6, -37.6, 'cloth-stripe', 1.1) +
    circle(18, -35.4, 2.2, 'bag');
}

export function notificationsSpot() {
  return roadSpot('notifications', {
    orbX: 74,
    clouds: [[214, 42, 58]],
    farBaobab: [56, 124, 24],
    nearBaobab: [246, 84],
    roadside: onVerge(144, bell(), 1.4),
  });
}
