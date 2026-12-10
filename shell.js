import { paint } from './scene.js';
import { playCue } from './sound.js';

const $ = (sel) => document.querySelector(sel);
const ui = {
  stage: $('#stage'),
  objects: $('#objects'),
  stats: $('#stats'),
  manuscript: $('#manuscript'),
  sheetPart: $('#sheet-part'),
  sheetDept: $('#sheet-dept'),
  sheetSerial: $('#sheet-serial'),
  sheetMeta: $('#sheet-meta'),
  sheetBody: $('#sheet-body'),
  sheetClue: $('#sheet-clue'),
  stampSeal: $('#stamp-seal'),
  rulingBar: $('#ruling-bar'),
  news: $('#news'),
  ready: $('#ready'),
  end: $('#end'),
  menu: $('#menu'),
  start: $('#start'),
  pause: $('#pause'),
  resume: $('#resume'),
  reset: $('#reset'),
  restart: $('#restart'),
  endReset: $('#end-reset'),
  endSwitchTier: $('#end-switch-tier'),
  locale: $('#locale'),
  sound: $('#sound'),
  tierPill: $('#tier-pill'),
  tierToggle: $('#tier-toggle'),
  pickTier0: $('#pick-tier-0'),
  pickTier1: $('#pick-tier-1'),
  tier0Title: $('#tier-0-title'),
  tier0Desc: $('#tier-0-desc'),
  tier1Title: $('#tier-1-title'),
  tier1Desc: $('#tier-1-desc'),
  readySubtitle: $('#ready-subtitle'),
  ruleBreakdownTitle: $('#rule-breakdown-title'),
  ruleBreakdown: $('#rule-breakdown'),
  mistakesTitle: $('#mistakes-title'),
  mistakesList: $('#mistakes-list'),
};

const canvas = $('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const query = new URLSearchParams(location.search);
let seed = (Number(query.get('seed')) >>> 0) || 1;
const fast = query.has('fast');
const initialTier = query.get('tier') === '0' || query.get('tier') === '1' ? 1 : 2;
window.GAME_RULES.setBrowserTier(initialTier);

const kernel = window.GAKernel(window.GAME_RULES);
const G = kernel.api;
const dictionary = {};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let lang = query.get('lang') === 'en' ? 'en' : 'ko';
let flow = 'ready';
let paused = false;
let sound = false;
let dirty = true;
let lastTime = 0;
let sceneStartedAt = 0;
let pauseStartedAt = 0;
let pausedFor = 0;
let actionTime = -10000;
let effect = null;
let layout = null;
let palette = null;
let hoverWord = '';
let stampTimer = null;

document.documentElement.dataset.gaFlow = 'off';
document.documentElement.dataset.gaTurn = 'turn';
window.__GA__ = G;
window.__GA_READY__ = false;

const rawStep = G.step;
G.step = (action) => (flow === 'paused' ? false : rawStep(action));

const t = (key, values = {}) => {
  const dict = dictionary[lang] || {};
  const raw = key.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), dict);
  const str = typeof raw === 'string' ? raw : key;
  return str.replace(/\{\s*(\w+)\s*\}/g, (_, name) => values[name] ?? '');
};

const text = (el, val) => {
  if (el && el.textContent !== val) el.textContent = val;
};

function addStat(labelText, opts = {}) {
  const el = document.createElement('span');
  el.className = 'measure ' + (opts.style || '');
  if (opts.meter) {
    const m = opts.meter;
    const lbl = document.createElement('span');
    lbl.setAttribute('data-ga-meter-label', '');
    lbl.textContent = m.title;
    el.append(lbl, ' ', m.valueText ?? labelText);
    el.setAttribute('data-ga-meter', m.key);
    el.setAttribute('data-ga-threshold', String(m.threshold ?? 0));
    el.setAttribute('data-ga-fail', m.fail || 'below');
    el.setAttribute('data-ga-level', m.warn ? 'danger' : 'ok');
    if (m.warn) {
      const b = document.createElement('b');
      b.setAttribute('data-ga-warning', '');
      b.textContent = m.warn;
      el.append(b);
    }
  } else {
    el.textContent = labelText;
  }
  ui.stats.append(el);
  return el;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function highlightSegment(seg, phrase) {
  const escaped = escapeHtml(seg);
  if (!phrase) return escaped;
  const parts = phrase.split('...').map((p) => p.trim()).filter(Boolean);
  let out = escaped;
  for (const part of parts) {
    const escPart = escapeHtml(part);
    const idx = out.indexOf(escPart);
    if (idx >= 0) {
      out = out.slice(0, idx) + '<mark class="clue-mark">' + escPart + '</mark>' + out.slice(idx + escPart.length);
    }
  }
  return out;
}

function renderManuscript(S) {
  const doc = S.current;
  if (!doc || G.status() !== 'playing') {
    ui.manuscript.hidden = true;
    return;
  }
  ui.manuscript.hidden = false;
  ui.sheetPart.textContent = t('partLabels.' + doc.part);
  ui.sheetPart.dataset.part = doc.part;
  ui.sheetDept.textContent = doc.dept;
  ui.sheetSerial.textContent = `#${String(S.docIndex + 1).padStart(2, '0')} / ${S.totalDocs}`;
  ui.sheetMeta.textContent = doc.meta || '';
  ui.sheetMeta.hidden = !doc.meta;

  const beforeHtml = S.inspected ? highlightSegment(doc.before, doc.highlight) : escapeHtml(doc.before);
  const afterHtml = S.inspected ? highlightSegment(doc.after, doc.highlight) : escapeHtml(doc.after);
  const blankText = hoverWord ? escapeHtml(hoverWord) : '________';
  const blankCls = hoverWord ? 'blank-slot previewing' : 'blank-slot';
  ui.sheetBody.innerHTML = `${beforeHtml}<span class="${blankCls}" id="blank-slot">${blankText}</span>${afterHtml}`;

  if (S.inspected) {
    const ruleName = t('ruleNames.' + doc.rule);
    const clueText = lang === 'ko' ? doc.clueKo : doc.clueEn;
    ui.sheetClue.textContent = `🔍 [${ruleName}] ${clueText}`;
    ui.sheetClue.hidden = false;
  } else {
    ui.sheetClue.hidden = true;
  }
}

function updateBlankPreview(word) {
  hoverWord = word || '';
  const slot = $('#blank-slot');
  if (!slot) return;
  slot.textContent = hoverWord || '________';
  slot.classList.toggle('previewing', Boolean(hoverWord));
}

function flashStamp(ok) {
  clearTimeout(stampTimer);
  ui.stampSeal.textContent = ok ? t('stampApproved') : t('stampRework');
  ui.stampSeal.className = 'stamp-seal ' + (ok ? 'show-ok' : 'show-bad');
  ui.manuscript.classList.remove('flash-ok', 'flash-bad');
  ui.manuscript.classList.add(ok ? 'flash-ok' : 'flash-bad');
  stampTimer = setTimeout(() => {
    ui.stampSeal.className = 'stamp-seal';
    ui.manuscript.classList.remove('flash-ok', 'flash-bad');
  }, fast ? 80 : 620);
}

function act(id) {
  if (flow !== 'playing' || G.status() !== 'playing') return;
  hoverWord = '';
  if (!G.step(id)) return;
  if (id.startsWith('block-')) flashStamp(kernel.S.ok);
  if (sound) {
    const cue = G.status() === 'won' ? 'won' : kernel.S.ok ? 'good' : 'miss';
    playCue(cue, palette?.wave || 'triangle');
  }
  draw(lastTime);
}

function renderTray(S, legal) {
  ui.objects.replaceChildren();
  const doc = S.current;
  if (!doc || G.status() !== 'playing') return;

  const grid = document.createElement('div');
  grid.className = 'block-grid';
  doc.choices.forEach((choice, idx) => {
    const id = 'block-' + idx;
    if (!legal.has(id)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ga-button target type-block';
    btn.setAttribute('data-ga-action', id);
    btn.setAttribute('data-ga-world-object', id);

    const keycap = document.createElement('span');
    keycap.className = 'keycap';
    keycap.setAttribute('aria-hidden', 'true');
    keycap.textContent = String(idx + 1);

    const wordSpan = document.createElement('span');
    wordSpan.textContent = choice.word;

    btn.append(keycap, wordSpan);
    btn.addEventListener('mouseenter', () => updateBlankPreview(choice.word));
    btn.addEventListener('mouseleave', () => updateBlankPreview(''));
    btn.addEventListener('focus', () => updateBlankPreview(choice.word));
    btn.addEventListener('blur', () => updateBlankPreview(''));
    btn.onclick = () => act(id);
    grid.append(btn);
  });
  ui.objects.append(grid);

  const toolsRow = document.createElement('div');
  toolsRow.className = 'desk-tools';

  const toolGroup = document.createElement('div');
  toolGroup.className = 'tool-group';

  const lensBtn = document.createElement('button');
  lensBtn.type = 'button';
  lensBtn.className = 'ga-button target tool-btn lens-btn';
  if (legal.has('inspect')) {
    lensBtn.setAttribute('data-ga-action', 'inspect');
    lensBtn.setAttribute('data-ga-world-object', 'inspect');
    lensBtn.textContent = '🔍 ' + t('inspectBtn');
    lensBtn.onclick = () => act('inspect');
  } else {
    lensBtn.disabled = true;
    lensBtn.textContent = '🔍 ' + t('inspectUsed');
  }
  toolGroup.append(lensBtn);

  if (legal.has('wait')) {
    const waitBtn = document.createElement('button');
    waitBtn.type = 'button';
    waitBtn.className = 'ga-button target tool-btn wait-btn idle';
    waitBtn.setAttribute('data-ga-action', 'wait');
    waitBtn.textContent = '⏳ ' + t('waitBtn');
    waitBtn.onclick = () => act('wait');
    toolGroup.append(waitBtn);
  }

  const hint = document.createElement('span');
  hint.className = 'tray-hint';
  hint.textContent = t('trayHint');

  toolsRow.append(toolGroup, hint);
  ui.objects.append(toolsRow);
}

function renderRulingBar(S, status) {
  if (status !== 'playing') {
    ui.rulingBar.hidden = true;
    return;
  }
  ui.rulingBar.hidden = false;
  if (S.lastRuling && (S.notice === 'approved' || S.notice === 'streakBonus' || S.notice === 'rework')) {
    const r = S.lastRuling;
    const ruleLabel = t('ruleNames.' + r.rule);
    const note = lang === 'ko' ? r.noteKo : r.noteEn;
    const prefix = r.ok ? (S.notice === 'streakBonus' ? '✓🔥 ' : '✓ ') : '✗ ';
    ui.rulingBar.dataset.tone = r.ok ? 'success' : 'danger';
    ui.rulingBar.innerHTML = `<strong>${prefix}[${escapeHtml(ruleLabel)}] ${escapeHtml(r.correct)}</strong> ${escapeHtml(note)}`;
  } else {
    ui.rulingBar.dataset.tone = S.notice === 'timeSpent' ? 'danger' : 'info';
    ui.rulingBar.textContent = S.notice ? t(S.notice) : t('openingNotice');
  }
}

function renderEndScreen(S, status) {
  const won = status === 'won';
  text($('#end h2'), t(won ? 'win' : 'loss'));
  const cause = $('#end [data-ga-cause]');
  const causeMeter = S.lastFailure === 'tooManyClaims' ? 'claims' : S.lastFailure === 'outOfTime' ? 'time' : 'good';
  cause.dataset.gaCause = won ? '' : causeMeter;
  const causeKey = won ? 'winCause' : (S.lastFailure || 'quotaMissed');
  text(cause, t(causeKey, S));
  text($('#end .recap'), t(won ? 'recapWin' : 'recapLoss', S));

  const tally = $('#tally');
  tally.replaceChildren();
  const s1 = document.createElement('span');
  s1.className = 'measure';
  s1.textContent = t('approvedCount', S);
  const s2 = document.createElement('span');
  s2.className = 'measure';
  s2.textContent = t('claimsCount', S);
  tally.append(s1, s2);

  // Rule breakdown (K1-K5)
  text(ui.ruleBreakdownTitle, t('ruleBreakdownTitle'));
  ui.ruleBreakdown.replaceChildren();
  for (const r of ['K1', 'K2', 'K3', 'K4', 'K5']) {
    const stat = S.ruleStats[r] || { right: 0, total: 0 };
    const chip = document.createElement('div');
    const cls = stat.total > 0 && stat.right === stat.total ? 'perfect' : stat.total > 0 && stat.right < stat.total ? 'weak' : '';
    chip.className = 'rule-chip ' + cls;
    chip.innerHTML = `<span>${escapeHtml(t('ruleNames.' + r))}</span><b>${stat.right}/${stat.total}</b>`;
    ui.ruleBreakdown.append(chip);
  }

  // Mistakes correction slips
  text(ui.mistakesTitle, t('mistakesTitle'));
  ui.mistakesList.replaceChildren();
  if (!S.mistakes.length) {
    const li = document.createElement('li');
    li.className = 'mistake-item';
    li.style.borderLeftColor = 'var(--sage)';
    li.textContent = t('noMistakes');
    ui.mistakesList.append(li);
  } else {
    for (const m of S.mistakes) {
      const li = document.createElement('li');
      li.className = 'mistake-item';
      const note = lang === 'ko' ? m.noteKo : m.noteEn;
      li.innerHTML = `
        <div class="mistake-sentence">${escapeHtml(m.before)}<b>[ ${escapeHtml(m.correct)} ]</b>${escapeHtml(m.after)}</div>
        <div class="mistake-picks">
          <span>[${escapeHtml(t('ruleNames.' + m.rule))}]</span>
          <span class="bad">${escapeHtml(t('yourPick'))}: ${escapeHtml(m.picked)}</span>
          <span class="good">${escapeHtml(t('correctPick'))}: ${escapeHtml(m.correct)}</span>
        </div>
        <div class="mistake-note">${escapeHtml(note)}</div>
      `;
      ui.mistakesList.append(li);
    }
  }

  // Switch to the other difficulty tier button
  text(ui.endSwitchTier, S.tier === 1 ? t('switchTier1') : t('switchTier0'));
}

const roles = ['sky', 'surface', 'ink', 'accent', 'on-accent', 'danger', 'success', 'mid', 'night', 'ground'];
function size() {
  const w = innerWidth;
  const h = innerHeight;
  const dpr = Math.min(3, devicePixelRatio || 1);
  if (layout?.w === w && layout?.h === h && layout?.dpr === dpr) return;
  const style = getComputedStyle(document.documentElement);
  palette = Object.fromEntries(roles.map((k) => [k, style.getPropertyValue('--ga-' + k).trim()]));
  palette.pack = style.getPropertyValue('--ga-pack').trim();
  palette.wave = style.getPropertyValue('--cue-wave').trim() || 'triangle';
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  layout = { w, h, dpr, phone: w < 680 };
  dirty = true;
}

function draw(now) {
  size();
  const S = kernel.S;
  if (dirty && S) {
    dirty = false;
    document.documentElement.lang = lang;
    document.title = t('title');
    const status = G.status();
    if (status !== 'playing') flow = 'ended';
    else if (flow === 'ended') flow = 'playing';
    document.documentElement.dataset.gaState = flow;

    text($('#mast h1'), t('title'));
    text(ui.tierPill, S.tier === 1 ? t('tier0') : t('tier1'));
    ui.tierPill.dataset.tier = String(S.tier === 1 ? 0 : 1);
    text(ui.tierToggle, S.tier === 1 ? t('tier1') : t('tier0'));
    text($('#mast .goal'), t('goal', S));
    text(ui.pause, t('pause'));
    text(ui.locale, t('language'));
    text(ui.sound, t(sound ? 'mute' : 'sound'));
    ui.sound.setAttribute('aria-pressed', String(sound));

    // Ready panel
    text($('#ready h2'), t('title'));
    text(ui.readySubtitle, t('subtitle'));
    text($('#ready .goal'), t('goal', S));
    text($('#ready #rules'), t('rules'));
    text(ui.start, t('start'));
    text(ui.tier0Title, t('tier0'));
    text(ui.tier0Desc, t('tier0Desc'));
    text(ui.tier1Title, t('tier1'));
    text(ui.tier1Desc, t('tier1Desc'));
    ui.pickTier0.setAttribute('aria-checked', String(S.tier === 1));
    ui.pickTier1.setAttribute('aria-checked', String(S.tier !== 1));

    // Pause / End labels
    text($('#menu h2'), t('paused'));
    text(ui.resume, t('resume'));
    text(ui.reset, t('restart'));
    text(ui.restart, t('restart'));
    text(ui.endReset, t('backToStart'));

    // Stats bar
    ui.stats.replaceChildren();
    addStat(t('docProgress', { current: Math.min(S.docIndex + 1, S.totalDocs), total: S.totalDocs }));
    addStat('', {
      meter: {
        key: 'good', min: 0, max: S.totalDocs, threshold: S.target,
        title: lang === 'ko' ? '승인' : 'Approved', valueText: `${S.good}/${S.target}`,
      },
    });
    addStat('', {
      meter: {
        key: 'claims', min: 0, max: S.maxClaims, threshold: S.maxClaims, fail: 'above',
        title: lang === 'ko' ? '클레임' : 'Claims', valueText: `${S.claims}/${S.maxClaims}`,
        warn: S.claims === S.maxClaims - 1 ? t('claimWarn') : '',
      },
    });
    addStat('', {
      meter: {
        key: 'time', min: 0, max: S.timeMax, threshold: 0, fail: 'below',
        title: lang === 'ko' ? '마감' : 'Clock', valueText: lang === 'ko' ? `${S.time}틱` : `${S.time}t`,
        warn: S.time <= 4 ? t('dueSoon') : '',
      },
    });
    addStat(t('streakStat', S), { style: S.streak >= 2 ? 'streak-hot' : '' });

    renderManuscript(S);
    renderRulingBar(S, status);
    renderTray(S, new Set(G.legalActions().map((a) => a.id)));

    ui.objects.inert = flow !== 'playing' || status !== 'playing';
    ui.end.hidden = status === 'playing';
    ui.menu.hidden = flow !== 'paused';
    ui.ready.hidden = flow !== 'ready';
    ui.pause.hidden = flow !== 'playing';
    ui.endReset.hidden = flow !== 'ended';
    ui.stage.dataset.status = status;

    if (status !== 'playing') renderEndScreen(S, status);
  }

  if (layout && palette && S) {
    const { dpr } = layout;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const clockNow = flow === 'ready' ? sceneStartedAt : paused ? pauseStartedAt : now;
    paint(ctx, {
      S,
      layout,
      p: palette,
      time: reducedMotion.matches ? 0 : Math.max(0, clockNow - sceneStartedAt - pausedFor) / 1000,
      motion: !reducedMotion.matches,
      status: G.status(),
      effect,
      age: reducedMotion.matches ? 1200 : clockNow - actionTime,
    });
  }
}

kernel.on((event, action) => {
  dirty = true;
  if (flow === 'ready' && event === 'step') {
    flow = 'playing';
    paused = false;
    pausedFor = 0;
    sceneStartedAt = performance.now();
  }
  if (event === 'reset' || event === 'restore') {
    sceneStartedAt = performance.now();
    pausedFor = 0;
    effect = null;
    hoverWord = '';
    actionTime = -10000;
  } else {
    effect = { id: action?.id || '', good: kernel.S.ok };
    actionTime = performance.now();
  }
});

function selectTier(tier, startImmediately = false) {
  window.GAME_RULES.setBrowserTier(tier);
  query.set('tier', String(tier));
  history.replaceState(null, '', '?' + query);
  paused = false;
  pausedFor = 0;
  flow = startImmediately ? 'playing' : 'ready';
  G.reset(seed);
  sceneStartedAt = performance.now();
  dirty = true;
  draw(lastTime);
}

ui.pickTier0.onclick = () => selectTier(1, false);
ui.pickTier1.onclick = () => selectTier(2, false);
ui.tierToggle.onclick = () => {
  const nextTier = kernel.S.tier === 1 ? 2 : 1;
  seed = (seed + 1) >>> 0;
  selectTier(nextTier, flow === 'playing');
};
ui.endSwitchTier.onclick = () => {
  const nextTier = kernel.S.tier === 1 ? 2 : 1;
  seed = (seed + 1) >>> 0;
  selectTier(nextTier, true);
};

ui.locale.onclick = () => {
  lang = lang === 'ko' ? 'en' : 'ko';
  query.set('lang', lang);
  history.replaceState(null, '', '?' + query);
  dirty = true;
  draw(lastTime);
};

ui.sound.onclick = () => {
  sound = !sound;
  if (sound) playCue('good', palette?.wave || 'triangle');
  dirty = true;
  draw(lastTime);
};

function start() {
  if (flow !== 'ready') return;
  sceneStartedAt = performance.now();
  pausedFor = 0;
  paused = false;
  flow = 'playing';
  dirty = true;
  draw(lastTime);
  ui.objects.querySelector('button')?.focus();
}

function pause(next) {
  if (G.status() !== 'playing') return;
  if (next && flow !== 'playing') return;
  if (!next && flow !== 'paused') return;
  const now = performance.now();
  if (next) pauseStartedAt = now;
  else {
    const pausedMs = now - pauseStartedAt;
    pausedFor += pausedMs;
    actionTime += pausedMs;
  }
  paused = next;
  flow = next ? 'paused' : 'playing';
  dirty = true;
  draw(lastTime);
  (paused ? ui.resume : ui.pause).focus();
}

function restart() {
  paused = false;
  pausedFor = 0;
  flow = 'playing';
  seed = (seed + 1) >>> 0;
  G.reset(seed);
  sceneStartedAt = performance.now();
  dirty = true;
  draw(lastTime);
  ui.objects.querySelector('button')?.focus();
}

function resetToReady() {
  paused = false;
  pausedFor = 0;
  flow = 'ready';
  G.reset(seed);
  sceneStartedAt = performance.now();
  dirty = true;
  draw(lastTime);
  ui.start.focus();
}

ui.start.onclick = start;
ui.pause.onclick = () => pause(true);
ui.resume.onclick = () => pause(false);
ui.restart.onclick = restart;
ui.reset.onclick = ui.endReset.onclick = resetToReady;

document.addEventListener('keydown', (event) => {
  if (event.repeat || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Escape') {
    if (flow === 'playing' || flow === 'paused') pause(flow === 'playing');
    return;
  }
  if (flow === 'ready' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    start();
    return;
  }
  if ((flow === 'paused' || flow === 'ended') && event.key.toLowerCase() === 'r') {
    resetToReady();
    return;
  }
  if (flow === 'playing' && G.status() === 'playing') {
    if (['1', '2', '3', '4'].includes(event.key)) {
      event.preventDefault();
      act('block-' + (Number(event.key) - 1));
    } else if (event.key === ' ') {
      event.preventDefault();
      act('inspect');
    }
  }
});

function frame(now) {
  lastTime = now;
  draw(now);
  requestAnimationFrame(frame);
}

Promise.all(['ko', 'en'].map(async (code) => {
  const res = await fetch(`i18n/${code}.json`);
  dictionary[code] = await res.json();
})).then(() => {
  G.reset(seed);
  window.__GA_READY__ = true;
  draw(performance.now());
  requestAnimationFrame(frame);
});
