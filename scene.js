import { oval, rect, seeded, sparks } from './draw.js';

const bgImg = new Image();
let bgLoaded = false;
bgImg.onload = () => { bgLoaded = true; };
bgImg.src = 'assets/bg-pressroom.webp';

function drawCover(c, img, w, h) {
  const ir = img.naturalWidth / img.naturalHeight;
  const vr = w / h;
  let dw, dh, dx, dy;
  if (vr > ir) {
    dw = w;
    dh = w / ir;
    dx = 0;
    dy = (h - dh) * 0.48;
  } else {
    dh = h;
    dw = h * ir;
    dx = (w - dw) * 0.5;
    dy = 0;
  }
  c.drawImage(img, dx, dy, dw, dh);
}

export function paint(c, { S, layout, p, time, motion, effect, age, status }) {
  const { w, h } = layout;
  const k = Math.max(0.7, Math.min(1.25, Math.min(w / 1280, h / 800)));

  // 1. Rich fallback warm walnut gradient while WebP decodes (instant)
  const fallback = c.createLinearGradient(0, 0, 0, h);
  fallback.addColorStop(0, '#1e1915');
  fallback.addColorStop(0.45, '#2b221a');
  fallback.addColorStop(1, '#1d2d24');
  c.fillStyle = fallback;
  c.fillRect(0, 0, w, h);

  // 2. Painterly publishing-house desk illustration (full-bleed cover)
  if (bgLoaded) {
    drawCover(c, bgImg, w, h);
  }

  // 3. Soft vignette & top masthead readability gradient
  const topGrad = c.createLinearGradient(0, 0, 0, Math.min(180, h * 0.24));
  topGrad.addColorStop(0, 'rgba(14, 11, 9, 0.72)');
  topGrad.addColorStop(0.65, 'rgba(14, 11, 9, 0.34)');
  topGrad.addColorStop(1, 'rgba(14, 11, 9, 0)');
  c.fillStyle = topGrad;
  c.fillRect(0, 0, w, Math.min(180, h * 0.24));

  // Subtle desk depth darkening on failure or deadline tension
  if (status === 'lost') {
    c.fillStyle = 'rgba(72, 16, 12, 0.24)';
    c.fillRect(0, 0, w, h);
  } else if (S.time <= 4 && status === 'playing') {
    const pulse = motion ? 0.08 + Math.sin(time * 4.5) * 0.05 : 0.09;
    c.fillStyle = `rgba(158, 45, 30, ${pulse.toFixed(3)})`;
    c.fillRect(0, 0, w, h);
  }

  // 4. Living warm emerald banker's lamp glow breathing on the left
  const lampX = w * 0.185;
  const lampY = h * 0.27;
  const flicker = motion ? 1 + Math.sin(time * 2.1) * 0.045 + Math.sin(time * 5.3) * 0.015 : 1;
  const lampGlow = c.createRadialGradient(lampX, lampY, 10, lampX, lampY + 40 * k, 360 * k * flicker);
  lampGlow.addColorStop(0, 'rgba(255, 224, 148, 0.26)');
  lampGlow.addColorStop(0.35, 'rgba(244, 190, 96, 0.11)');
  lampGlow.addColorStop(1, 'rgba(244, 190, 96, 0)');
  c.save();
  c.globalCompositeOperation = 'screen';
  c.fillStyle = lampGlow;
  c.fillRect(0, 0, w, h);
  c.restore();

  // 5. Gently drifting golden dust motes in the twilight lamp beam
  for (let i = 0; i < 22; i++) {
    const phase = seeded(i * 11 + 3);
    const speed = 10 + (i % 5) * 3.5;
    const driftY = motion ? (time * speed + phase * 320) % 340 : phase * 320;
    const driftX = motion ? Math.sin(time * 0.8 + i * 1.7) * 14 : 0;
    const mx = w * (0.06 + seeded(i * 7 + 1) * 0.88) + driftX;
    const my = h * 0.12 + driftY;
    const alpha = 0.22 + 0.26 * Math.sin(phase * 6.28 + (motion ? time * 1.4 : 0));
    const r = (1.1 + (i % 3) * 0.55) * k;
    oval(c, mx, my, r, r, `rgba(255, 232, 178, ${Math.max(0.08, alpha).toFixed(2)})`);
  }

  // 6. Tactile stamp / syntax-scan ink & gold spark burst on action
  const reacting = effect && age < 850;
  if (reacting) {
    const sparkColor = effect.id === 'inspect' ? '#f0b85c' : effect.good ? '#76b583' : '#e05a47';
    sparks(c, w * 0.5, h * 0.45, age, sparkColor, k * 1.15);
  }

  // 7. Celebratory golden-leaf & wax-seal confetti on shift win
  if (status === 'won') {
    const cols = ['#f3d082', '#fcf2d8', '#6da678', '#c95342'];
    for (let i = 0; i < 34; i++) {
      const fall = (seeded(i + 800) * h * 0.8 + (motion ? time * (46 + (i % 7) * 6) : 0)) % h;
      const cx = seeded(i + 500) * w + (motion ? Math.sin(time * 2.2 + i) * 18 : 0);
      c.save();
      c.translate(cx, fall);
      c.rotate(motion ? time * 1.6 + i : i);
      rect(c, -5 * k, -3 * k, 10 * k, 6 * k, cols[i % cols.length], 1.5);
      c.restore();
    }
  }
}
