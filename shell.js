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
  sheetQuestion: $('#sheet-question'),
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
  pickTier2: $('#pick-tier-2'),
  tier0Title: $('#tier-0-title'),
  tier0Desc: $('#tier-0-desc'),
  tier1Title: $('#tier-1-title'),
  tier1Desc: $('#tier-1-desc'),
  tier2Title: $('#tier-2-title'),
  tier2Desc: $('#tier-2-desc'),
  readySubtitle: $('#ready-subtitle'),
  masterBadge: $('#master-badge'),
  ruleBreakdownTitle: $('#rule-breakdown-title'),
  ruleBreakdown: $('#rule-breakdown'),
  mistakesTitle: $('#mistakes-title'),
  mistakesList: $('#mistakes-list'),
  openVocab: $('#open-vocab'),
  readyVocab: $('#ready-vocab'),
  endVocab: $('#end-vocab'),
  menuVocab: $('#menu-vocab'),
  vocabModal: $('#vocab-modal'),
  vocabTitle: $('#vocab-title'),
  vocabProgress: $('#vocab-progress'),
  closeVocab: $('#close-vocab'),
  vtabShift: $('#vtab-shift'),
  vtabAll: $('#vtab-all'),
  vtabTodo: $('#vtab-todo'),
  vocabHideToggle: $('#vocab-hide-toggle'),
  vocabSearch: $('#vocab-search'),
  vocabList: $('#vocab-list'),
};

const canvas = $('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const query = new URLSearchParams(location.search);
let seed = (Number(query.get('seed')) >>> 0) || 1;
const fast = query.has('fast');
const reqTier = query.get('tier');
const initialTier = reqTier === '0' || reqTier === '1' ? 1 : reqTier === '3' ? 3 : 2;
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

// Vocab Notebook & Master Bank solved state (persisted in localStorage)
const LEARNED_KEY = 'proof-desk:learned-vocab-v1';
const SOLVED_KEY = 'proof-desk:solved-docs-v1';
let learnedSet = new Set();
let solvedSet = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(LEARNED_KEY) || '[]');
  if (Array.isArray(saved)) learnedSet = new Set(saved);
  const savedDocs = JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]');
  if (Array.isArray(savedDocs)) solvedSet = new Set(savedDocs);
} catch { /* ignore storage restrictions */ }
let vocabOpen = false;
let vocabTab = 'shift';
let vocabQuery = '';
let vocabHideMeanings = false;
let peekedWords = new Set();
let flowBeforeVocab = null;

function saveLearned() {
  try { localStorage.setItem(LEARNED_KEY, JSON.stringify([...learnedSet])); } catch { /* ignore */ }
}
function saveSolved() {
  try { localStorage.setItem(SOLVED_KEY, JSON.stringify([...solvedSet])); } catch { /* ignore */ }
}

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

function formatLines(html) {
  return html.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
}

function renderManuscript(S) {
  const doc = S.current;
  if (!doc || G.status() !== 'playing') {
    ui.manuscript.hidden = true;
    return;
  }
  ui.manuscript.hidden = false;
  let partBadge = t('partLabels.' + doc.part);
  if (doc.format === 'part6') partBadge += ` (${doc.blankIdx + 1}/${doc.blankTotal})`;
  else if (doc.format === 'part7') partBadge += ` (Q${doc.qIdx + 1}/${doc.qTotal})`;
  ui.sheetPart.textContent = partBadge;
  ui.sheetPart.dataset.part = doc.part;
  ui.sheetDept.textContent = doc.dept;
  ui.sheetSerial.textContent = `#${String(S.docIndex + 1).padStart(2, '0')} / ${S.totalDocs}`;
  ui.sheetMeta.textContent = doc.meta || '';
  ui.sheetMeta.hidden = !doc.meta;

  ui.sheetBody.classList.toggle('is-short', doc.format === 'single');
  ui.sheetBody.classList.toggle('is-passage', doc.format !== 'single');

  if (doc.format === 'part6' && Array.isArray(doc.segments)) {
    const fills = (S.part6Fills && S.part6Fills[doc.groupId]) || {};
    let html = '';
    for (let i = 0; i < doc.segments.length; i++) {
      const seg = doc.segments[i];
      const segHtml = S.inspected ? highlightSegment(seg, doc.highlight) : escapeHtml(seg);
      html += formatLines(segHtml);
      if (i < doc.blankTotal) {
        if (i === doc.blankIdx) {
          const blankText = hoverWord ? escapeHtml(hoverWord) : `(${i + 1}) ________`;
          const blankCls = hoverWord ? 'blank-slot previewing' : 'blank-slot';
          html += `<span class="${blankCls}" id="blank-slot" data-blank-num="${i + 1}">${blankText}</span>`;
        } else if (fills[i]) {
          const cls = fills[i].ok ? 'filled-blank ok' : 'filled-blank bad';
          html += `<span class="${cls}">(${i + 1}) ${escapeHtml(fills[i].word)}</span>`;
        } else {
          html += `<span class="pending-blank">(${i + 1})</span>`;
        }
      }
    }
    ui.sheetBody.innerHTML = html;
    ui.sheetQuestion.hidden = true;
    const slot = $('#blank-slot');
    if (slot && typeof slot.scrollIntoView === 'function') {
      slot.scrollIntoView({ block: 'nearest' });
    }
  } else if (doc.format === 'part7') {
    const bodyHtml = S.inspected ? highlightSegment(doc.passage, doc.highlight) : escapeHtml(doc.passage);
    ui.sheetBody.innerHTML = formatLines(bodyHtml);
    ui.sheetBody.scrollTop = 0;
    ui.sheetQuestion.innerHTML = `<span class="q-badge">Q${doc.qIdx + 1}/${doc.qTotal}</span><span>${escapeHtml(doc.question)}</span>`;
    ui.sheetQuestion.hidden = false;
  } else {
    const beforeHtml = S.inspected ? highlightSegment(doc.before, doc.highlight) : escapeHtml(doc.before);
    const afterHtml = S.inspected ? highlightSegment(doc.after, doc.highlight) : escapeHtml(doc.after);
    const blankText = hoverWord ? escapeHtml(hoverWord) : '________';
    const blankCls = hoverWord ? 'blank-slot previewing' : 'blank-slot';
    ui.sheetBody.innerHTML = `${beforeHtml}<span class="${blankCls}" id="blank-slot">${blankText}</span>${afterHtml}`;
    ui.sheetBody.scrollTop = 0;
    ui.sheetQuestion.hidden = true;
  }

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
  const num = slot.dataset.blankNum;
  slot.textContent = hoverWord || (num ? `(${num}) ________` : '________');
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
  if (flow !== 'playing' || G.status() !== 'playing' || vocabOpen) return;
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

  const isLongChoices = doc.format === 'part7' || doc.choices.some((c) => c.word.length > 22);
  const grid = document.createElement('div');
  grid.className = 'block-grid' + (isLongChoices ? ' long-choices' : '');
  doc.choices.forEach((choice, idx) => {
    const id = 'block-' + idx;
    if (!legal.has(id)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ga-button target type-block' + (isLongChoices ? ' long-choice' : '');
    btn.setAttribute('data-ga-action', id);
    btn.setAttribute('data-ga-world-object', id);

    const keycap = document.createElement('span');
    keycap.className = 'keycap';
    keycap.setAttribute('aria-hidden', 'true');
    keycap.textContent = String(idx + 1);

    const wordSpan = document.createElement('span');
    wordSpan.className = 'choice-label';
    wordSpan.textContent = choice.word;

    btn.append(keycap, wordSpan);
    if (doc.format !== 'part7') {
      btn.addEventListener('mouseenter', () => updateBlankPreview(choice.word));
      btn.addEventListener('mouseleave', () => updateBlankPreview(''));
    }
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

function nextTierId(currentTier) {
  return currentTier === 1 ? 2 : currentTier === 2 ? 3 : 1;
}

function tierName(tierId) {
  return tierId === 1 ? t('tier0') : tierId === 3 ? t('tier2') : t('tier1');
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
      let promptHtml = '';
      if (m.format === 'part7' && m.question) {
        promptHtml = `<b>[Part 7]</b> ${escapeHtml(m.question)}`;
      } else {
        const bText = (m.before || '').replace(/\s+/g, ' ');
        const aText = (m.after || '').replace(/\s+/g, ' ');
        const bTrim = bText.length > 78 ? '…' + bText.slice(-78) : bText;
        const aTrim = aText.length > 78 ? aText.slice(0, 78) + '…' : aText;
        promptHtml = `${escapeHtml(bTrim)}<b>[ ${escapeHtml(m.correct)} ]</b>${escapeHtml(aTrim)}`;
      }
      li.innerHTML = `
        <div class="mistake-sentence">${promptHtml}</div>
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

  const nextId = nextTierId(S.tier);
  text(ui.endSwitchTier, tierName(nextId));
}

/* ── Vocab Wordbook Modal Renderer ───────────────────────────── */
function renderVocabModal() {
  if (!vocabOpen) return;
  const S = kernel.S;
  const allWords = window.GAME_RULES.wordbook || [];
  const shiftWords = S?.shiftVocab || [];
  const todoWords = allWords.filter((w) => !learnedSet.has(w.word.toLowerCase()));

  text(ui.vocabTitle, t('vocabTitle'));
  text(ui.vocabProgress, t('vocabProgress', { done: learnedSet.size, total: allWords.length }));
  text(ui.closeVocab, t('vocabClose'));
  text(ui.vtabShift, t('vtabShift', { count: shiftWords.length }));
  text(ui.vtabAll, t('vtabAll', { count: allWords.length }));
  text(ui.vtabTodo, t('vtabTodo', { count: todoWords.length }));
  text(ui.vocabHideToggle, vocabHideMeanings ? t('vocabShow') : t('vocabHide'));

  ui.vtabShift.setAttribute('aria-selected', String(vocabTab === 'shift'));
  ui.vtabAll.setAttribute('aria-selected', String(vocabTab === 'all'));
  ui.vtabTodo.setAttribute('aria-selected', String(vocabTab === 'todo'));

  ui.vocabSearch.placeholder = t('vocabSearch');
  const rawList = vocabTab === 'shift' ? shiftWords : vocabTab === 'todo' ? todoWords : allWords;
  const q = vocabQuery.trim().toLowerCase();
  const list = q
    ? rawList.filter((w) => w.word.toLowerCase().includes(q) || w.ko.toLowerCase().includes(q) || w.phrase.toLowerCase().includes(q))
    : rawList;
  ui.vocabList.replaceChildren();

  if (!list.length) {
    const empty = document.createElement('li');
    empty.className = 'vocab-empty';
    empty.textContent = t('vocabEmptyTodo');
    ui.vocabList.append(empty);
    return;
  }

  for (const item of list) {
    const key = item.word.toLowerCase();
    const isLearned = learnedSet.has(key);
    const isMasked = vocabHideMeanings && !peekedWords.has(key);

    const li = document.createElement('li');
    li.className = 'vocab-card' + (isLearned ? ' learned' : '');

    const top = document.createElement('div');
    top.className = 'vocab-card-top';

    const left = document.createElement('div');
    left.innerHTML = `<span class="vocab-word">${escapeHtml(item.word)}</span><span class="vocab-pos">${escapeHtml(item.pos)}</span>`;

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'vocab-check';
    checkBtn.textContent = isLearned ? t('vocabLearned') : '✓';
    checkBtn.onclick = (e) => {
      e.stopPropagation();
      if (learnedSet.has(key)) learnedSet.delete(key);
      else learnedSet.add(key);
      saveLearned();
      renderVocabModal();
    };
    top.append(left, checkBtn);

    const meaning = document.createElement('div');
    meaning.className = 'vocab-meaning' + (isMasked ? ' masked' : '');
    meaning.textContent = isMasked ? t('vocabTapPeek') : item.ko;

    const phrase = document.createElement('div');
    phrase.className = 'vocab-phrase';
    phrase.textContent = item.phrase;

    li.onclick = () => {
      if (!vocabHideMeanings) return;
      if (peekedWords.has(key)) peekedWords.delete(key);
      else peekedWords.add(key);
      renderVocabModal();
    };

    li.append(top, meaning, phrase);
    ui.vocabList.append(li);
  }
}

function openVocabModal() {
  if (vocabOpen) return;
  vocabOpen = true;
  flowBeforeVocab = flow;
  if (flow === 'playing') pause(true);
  ui.vocabModal.hidden = false;
  renderVocabModal();
  ui.closeVocab.focus();
}

function closeVocabModal() {
  if (!vocabOpen) return;
  vocabOpen = false;
  ui.vocabModal.hidden = true;
  if (flowBeforeVocab === 'playing' && flow === 'paused') pause(false);
  flowBeforeVocab = null;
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
    text(ui.tierPill, tierName(S.tier));
    ui.tierPill.dataset.tier = String(S.tier);
    text(ui.tierToggle, tierName(nextTierId(S.tier)));
    text(ui.openVocab, t('vocabBtn'));
    text(ui.readyVocab, t('vocabBtn'));
    text(ui.endVocab, t('vocabBtn'));
    text(ui.menuVocab, t('vocabBtn'));
    text($('#mast .goal'), t('goal', S));
    text(ui.pause, t('pause'));
    text(ui.locale, t('language'));
    text(ui.sound, t(sound ? 'mute' : 'sound'));
    ui.sound.setAttribute('aria-pressed', String(sound));

    // Ready panel
    text($('#ready h2'), t('title'));
    text(ui.readySubtitle, t('subtitle'));
    const statsInfo = window.GAME_RULES.bankStats || { total: 120, vocabCount: 240 };
    text(ui.masterBadge, t('masterBadge', { solved: solvedSet.size, total: statsInfo.total, vocab: statsInfo.vocabCount }));
    text($('#ready .goal'), t('goal', S));
    text($('#ready #rules'), t('rules'));
    text(ui.start, t('start'));
    text(ui.tier0Title, t('tier0'));
    text(ui.tier0Desc, t('tier0Desc'));
    text(ui.tier1Title, t('tier1'));
    text(ui.tier1Desc, t('tier1Desc'));
    text(ui.tier2Title, t('tier2'));
    text(ui.tier2Desc, t('tier2Desc'));
    ui.pickTier0.setAttribute('aria-checked', String(S.tier === 1));
    ui.pickTier1.setAttribute('aria-checked', String(S.tier === 2));
    ui.pickTier2.setAttribute('aria-checked', String(S.tier === 3));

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

    ui.objects.inert = flow !== 'playing' || status !== 'playing' || vocabOpen;
    ui.end.hidden = status === 'playing';
    ui.menu.hidden = flow !== 'paused' || vocabOpen;
    ui.ready.hidden = flow !== 'ready';
    ui.pause.hidden = flow !== 'playing';
    ui.endReset.hidden = flow !== 'ended';
    ui.stage.dataset.status = status;

    if (status !== 'playing') renderEndScreen(S, status);
    if (vocabOpen) renderVocabModal();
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
    if (kernel.S.ok && Array.isArray(kernel.S.solvedIds)) {
      let added = false;
      for (const id of kernel.S.solvedIds) {
        if (!solvedSet.has(id)) { solvedSet.add(id); added = true; }
      }
      if (added) saveSolved();
    }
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
ui.pickTier2.onclick = () => selectTier(3, false);
ui.tierToggle.onclick = () => {
  seed = (seed + 1) >>> 0;
  selectTier(nextTierId(kernel.S.tier), flow === 'playing');
};
ui.endSwitchTier.onclick = () => {
  seed = (seed + 1) >>> 0;
  selectTier(nextTierId(kernel.S.tier), true);
};

ui.openVocab.onclick = openVocabModal;
ui.readyVocab.onclick = openVocabModal;
ui.endVocab.onclick = openVocabModal;
ui.menuVocab.onclick = openVocabModal;
ui.closeVocab.onclick = closeVocabModal;
ui.vtabShift.onclick = () => { vocabTab = 'shift'; renderVocabModal(); };
ui.vtabAll.onclick = () => { vocabTab = 'all'; renderVocabModal(); };
ui.vtabTodo.onclick = () => { vocabTab = 'todo'; renderVocabModal(); };
ui.vocabHideToggle.onclick = () => {
  vocabHideMeanings = !vocabHideMeanings;
  peekedWords.clear();
  renderVocabModal();
};
ui.vocabSearch.oninput = (e) => {
  vocabQuery = e.target.value || '';
  renderVocabModal();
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
  if (!vocabOpen) (paused ? ui.resume : ui.pause).focus();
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
    if (vocabOpen) { closeVocabModal(); return; }
    if (flow === 'playing' || flow === 'paused') pause(flow === 'playing');
    return;
  }
  if (vocabOpen) return;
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
