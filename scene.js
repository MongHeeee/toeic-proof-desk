import { backdrop, line, oval, poly, rect, seeded, sparks } from './draw.js';

let poseRevision = 0;
let lastPose = 'idle';
let lastEffectRef = null;
let lastAction = '';

function drawEditor(c, x, y, k, time, pose, p, motion, holdingLens) {
  const breathe = motion ? Math.sin(time * 2.6) * 2.5 : 0;
  const happy = pose === 'celebrate' || pose === 'react';
  const worried = pose === 'fail';
  const scanning = Boolean(holdingLens);
  const stamping = pose === 'work' && !scanning;

  c.save();
  c.translate(x, y - breathe * k);
  c.scale(k, k);
  if (worried) c.rotate(-0.08);

  // Desk chair back & shadow
  oval(c, 0, 2, 34, 9, p.ink + '30');
  rect(c, -24, -64, 48, 36, p.night, 6);

  // Coat / waistcoat
  rect(c, -22, -52, 44, 48, p.ink, 10);
  poly(c, [[-12, -50], [12, -50], [6, -12], [-6, -12]], p.surface);
  line(c, [[0, -48], [0, -16]], p.accent, 3);

  // Arms
  const rightHandY = stamping ? -14 : scanning ? -56 : happy ? -74 : worried ? -46 : -26 + breathe;
  const rightHandX = stamping ? 34 : scanning ? 24 : 30;
  line(c, [[-16, -42], [-30, -20]], p.ink, 9);
  line(c, [[16, -42], [rightHandX, rightHandY]], p.ink, 9);
  oval(c, -30, -18, 5, 5, '#f2c79d');
  oval(c, rightHandX, rightHandY, 5, 5, '#f2c79d');

  // Tool in editor's right hand: wooden stamp or magnifying lens
  if (scanning) {
    c.beginPath();
    c.arc(rightHandX + 10, rightHandY - 12, 12, 0, Math.PI * 2);
    c.fillStyle = '#fff9e6cc';
    c.fill();
    c.strokeStyle = p.accent;
    c.lineWidth = 3.5;
    c.stroke();
    line(c, [[rightHandX + 2, rightHandY - 2], [rightHandX - 2, rightHandY + 6]], p.ink, 4);
  } else {
    // Wooden proofing stamp
    rect(c, rightHandX - 9, rightHandY - 6, 18, 8, p.accent, 2);
    rect(c, rightHandX - 4, rightHandY - 18, 8, 13, '#8c5e3c', 3);
    oval(c, rightHandX, rightHandY - 19, 6, 4, '#6e472b');
  }

  // Head & editor's green press visor
  oval(c, 0, -68, 19, 19, p.ink);
  oval(c, 0, -65, 16, 15, '#fbd7b0');
  // Press visor brim
  poly(c, [[-19, -74], [19, -74], [23, -68], [-23, -68]], p.success, p.ink, 1.5);
  // Glasses & eyes
  c.strokeStyle = p.ink;
  c.lineWidth = 1.6;
  c.strokeRect(-11, -67, 9, 7);
  c.strokeRect(2, -67, 9, 7);
  line(c, [[-2, -64], [2, -64]], p.ink, 1.5);
  oval(c, -6.5, -63.5, 1.6, 2, p.ink);
  oval(c, 6.5, -63.5, 1.6, 2, p.ink);

  // Mouth
  const mouth = happy
    ? [[-5, -56], [0, -52], [5, -56]]
    : worried
      ? [[-5, -52], [0, -56], [5, -52]]
      : [[-3, -55], [3, -55]];
  line(c, mouth, p.accent, 1.8);

  c.restore();

  const top = y - (90 + breathe) * k;
  return {
    id: 'editor',
    role: 'player',
    x,
    y: top,
    height: 92 * k,
    state: pose,
    bounds: { x: x - 34 * k, y: top, width: 68 * k, height: 92 * k },
    face: { x: x - 16 * k, y: y - (80 + breathe) * k, width: 32 * k, height: 26 * k },
  };
}

function drawStack(c, x, y, count, k, p, stamped) {
  const sheets = Math.max(0, Math.min(10, count));
  // Tray base
  rect(c, x - 44 * k, y - 4 * k, 88 * k, 14 * k, p.night, 3 * k);
  for (let i = 0; i < sheets; i++) {
    const sy = y - (7 + i * 4.5) * k;
    const j = (seeded(i * 7 + (stamped ? 13 : 1)) - 0.5) * 4 * k;
    rect(c, x - 36 * k + j, sy, 72 * k, 10 * k, i % 2 ? '#fbf2dd' : p.surface, 1.5 * k);
    line(c, [[x - 36 * k + j, sy], [x + 36 * k + j, sy]], p.ink + '60', 1);
    if (stamped && i === sheets - 1) {
      oval(c, x + 16 * k + j, sy + 5 * k, 7 * k, 3.5 * k, p.accent);
    }
  }
}

function drawWallClock(c, x, y, r, ratio, time, p, motion) {
  oval(c, x + 3, y + 3, r, r, p.ink + '30');
  oval(c, x, y, r, r, p.ink);
  oval(c, x, y, r - 4, r - 4, '#fbf2dd');
  // Remaining deadline wedge
  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * Math.max(0, Math.min(1, ratio));
  c.beginPath();
  c.moveTo(x, y);
  c.arc(x, y, r - 7, start, end);
  c.closePath();
  c.fillStyle = ratio <= 0.25 ? p.danger + '48' : p.success + '35';
  c.fill();
  // Tick marks
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, [
      [x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10)],
      [x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6)],
    ], p.ink, i % 3 === 0 ? 2 : 1);
  }
  // Hand
  const handAngle = end;
  line(c, [[x, y], [x + Math.cos(handAngle) * (r - 11), y + Math.sin(handAngle) * (r - 11)]],
    ratio <= 0.25 ? p.danger : p.ink, 2.5);
  const secAngle = motion ? (time * 0.9) % (Math.PI * 2) - Math.PI / 2 : -Math.PI / 2;
  line(c, [[x, y], [x + Math.cos(secAngle) * (r - 9), y + Math.sin(secAngle) * (r - 9)]], p.accent, 1.2);
  oval(c, x, y, 3, 3, p.ink);
}

export function paint(c, { S, layout, p, time, motion, effect, age, status }) {
  const { w, h } = layout;
  const k = Math.max(0.65, Math.min(1.25, Math.min(w / 1200, h / 760)));

  // 1. Warm fibrous paper wall backdrop
  backdrop(c, w, h, p.sky, p.ground);

  // Paper grain & ink wash dots
  for (let i = 0; i < 130; i++) {
    const gx = seeded(i * 3 + 1) * w;
    const gy = seeded(i * 3 + 2) * h;
    oval(c, gx, gy, 1.2 + (i % 3) * 0.4, 1.2, p.ink + '1c');
  }

  // Sunlit pressroom windows along the back wall
  const wallHorizon = h * 0.44;
  line(c, [[0, wallHorizon], [w, wallHorizon]], p.ink + '55', 2);
  const winW = 148 * k;
  const winH = 124 * k;
  for (const frac of [0.16, 0.5, 0.84]) {
    const wx = w * frac - winW / 2;
    const wy = wallHorizon - winH - 22 * k;
    if (wy > 6) {
      rect(c, wx - 4, wy - 4, winW + 8, winH + 8, p.ink + '88', 2);
      rect(c, wx, wy, winW, winH, '#fcf4df', 1);
      // Warm diagonal light shaft
      poly(c, [
        [wx + 12, wy + winH],
        [wx + winW - 6, wy + winH],
        [wx + winW + 40 * k, h * 0.72],
        [wx - 10 * k, h * 0.72],
      ], '#fff9e630');
      line(c, [[wx + winW / 2, wy], [wx + winW / 2, wy + winH]], p.mid, 3 * k);
      line(c, [[wx, wy + winH * 0.52], [wx + winW, wy + winH * 0.52]], p.mid, 3 * k);
    }
  }

  // Brass wall clock on left wall
  const clockRatio = S.timeMax ? S.time / S.timeMax : 1;
  drawWallClock(c, Math.max(66, w * 0.085), wallHorizon - 64 * k, 32 * k, clockRatio, time, p, motion);

  // Wooden desk surface (lower 58% of viewport)
  const deskY = wallHorizon;
  poly(c, [[0, deskY], [w, deskY], [w, h], [0, h]], '#c9ae7d');
  // Subtle wood grain lines
  for (let i = 0; i < 8; i++) {
    const ly = deskY + (i + 1) * ((h - deskY) / 9);
    line(c, [[0, ly], [w, ly + Math.sin(i * 1.4) * 4]], '#89674428', 1.5);
  }
  // Desk top trim
  rect(c, 0, deskY - 4, w, 8, p.night);

  // Sage editorial blotter mat under center workspace
  const matW = Math.min(w - 36, 940);
  const matH = Math.min(h - deskY - 34, 386);
  const matX = (w - matW) / 2;
  const matY = deskY + 20;
  rect(c, matX + 5, matY + 5, matW, matH, p.ink + '24', 5);
  rect(c, matX, matY, matW, matH, p.mid + '55', 4);
  c.strokeStyle = p.ink + '75';
  c.lineWidth = 2;
  c.strokeRect(matX + 8, matY + 8, matW - 16, matH - 16);

  // Left stack: remaining inbox memos; Right stack: approved outbox memos
  const remaining = Math.max(0, S.totalDocs - S.docIndex);
  if (w >= 1040) {
    drawStack(c, Math.max(76, matX * 0.5), deskY + 125 * k, remaining, k, p, false);
    drawStack(c, Math.min(w - 76, matX + matW + (w - (matX + matW)) * 0.5), deskY + 125 * k, S.good, k, p, true);

    // Red-ink claim slips on right desk edge
    const claimX = Math.min(w - 76, matX + matW + (w - (matX + matW)) * 0.5);
    const claimY = deskY + 225 * k;
    rect(c, claimX - 30 * k, claimY, 60 * k, 10 * k, p.ink, 2);
    line(c, [[claimX, claimY], [claimX, claimY - 44 * k]], p.ink, 3 * k);
    for (let i = 0; i < S.claims; i++) {
      const sy = claimY - (12 + i * 11) * k;
      poly(c, [
        [claimX - 24 * k, sy],
        [claimX + 24 * k, sy - 3 * k],
        [claimX + 20 * k, sy + 7 * k],
        [claimX - 22 * k, sy + 9 * k],
      ], p.danger, p.ink, 1);
    }
  }

  // Animated Proofreading Editor character positioned cleanly behind the desk (top-right area)
  const reacting = effect && age < 900;
  const holdingLens = reacting && effect.id === 'inspect';
  let pose = 'idle';
  if (status === 'won') pose = 'celebrate';
  else if (status === 'lost') pose = 'fail';
  else if (reacting) {
    if (effect.id === 'inspect') pose = 'work';
    else if (!effect.good) pose = 'fail';
    else pose = age < 320 ? 'work' : 'react';
  }
  if (pose !== lastPose || (effect && effect !== lastEffectRef)) {
    poseRevision += 1;
    lastPose = pose;
    lastEffectRef = effect;
    lastAction = effect?.id || '';
  }

  const editorX = w >= 1040 ? Math.min(w - 92, matX + matW + (w - (matX + matW)) * 0.5) : w - 70;
  const editorY = wallHorizon + 16 * k;
  const editorActor = drawEditor(c, editorX, editorY, k * 1.05, time, pose, p, motion, holdingLens);

  // Stamp ink / spark reaction when stamping or inspecting
  if (reacting && age < 820) {
    const sparkColor = effect.id === 'inspect' ? p.accent : effect.good ? p.success : p.danger;
    sparks(c, w * 0.5, h * 0.44, age, sparkColor, k);
  }

  // Drifting sunlit paper dust motes
  for (let i = 0; i < 14; i++) {
    const drift = motion ? (time * 16 + i * 31) % 240 : i * 18;
    const dx = w * (0.1 + seeded(i + 40) * 0.8) + (motion ? Math.sin(time + i) * 8 : 0);
    const dy = wallHorizon - 140 * k + drift;
    oval(c, dx, dy, 1.8 * k, 1.8 * k, '#fff8e299');
  }

  // Victory celebratory stamped pages drifting
  if (status === 'won') {
    const cols = [p.surface, p.accent, p.success];
    for (let i = 0; i < 28; i++) {
      const fall = (seeded(i + 800) * h * 0.65 + (motion ? time * (42 + (i % 7) * 5) : 0)) % (h * 0.8);
      const cx = seeded(i + 500) * w + (motion ? Math.sin(time * 2 + i) * 14 : 0);
      rect(c, cx, fall, 10 * k, 7 * k, cols[i % cols.length], 1);
    }
  }

  // Publish live cast witness for ga verify (life suite)
  window.__GA_LIFE__ = () => ({
    actors: [
      {
        ...editorActor,
        revision: poseRevision,
        action: lastAction,
      },
    ],
  });
}
