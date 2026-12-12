'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { codexModelName } = require('./agent-log');
const EFFORT_LABELS = { none: 'None', minimal: 'Minimal', low: 'Low', medium: 'Medium', high: 'High', xhigh: 'Extra high', persistent: 'Persistent', max: 'Max', ultra: 'Ultra' };
// 모델 목록: 설치된 codex에게 직접 묻는다(`codex debug models`). models_cache.json은 이 컴퓨터의 여러 Codex 버전이
// 번갈아 덮어써서(예: 데스크톱 앱의 옛 버전) 새 모델이 빠질 수 있다. 실패하면 그 캐시로. 10분 캐시.
let catalogMemo = null;
function debugModels() {
  if (catalogMemo && Date.now() - catalogMemo.at < 600000) return catalogMemo.p;
  const p = new Promise((resolve, reject) => require('node:child_process').execFile('codex', ['debug', 'models'], { timeout: 15000, maxBuffer: 8 << 20 }, (err, out) => {
    if (err) return reject(err);
    try { const d = JSON.parse(String(out)); if (!Array.isArray(d.models) || !d.models.length) throw new Error('empty'); resolve(d); } catch (e) { reject(e); }
  }));
  catalogMemo = { at: Date.now(), p }; p.catch(() => { catalogMemo = null; });
  return p;
}
async function models() {
  const data = await debugModels().catch(async () => JSON.parse(await fs.readFile(path.join(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), 'models_cache.json'), 'utf8')));
  return data.models.filter(m => m.visibility === 'list' && /^[\w.-]+$/.test(m.slug)).map(m => ({
    id: m.slug, name: codexModelName(m.slug), label: m.display_name || '', description: m.description || '',
    efforts: (m.supported_reasoning_levels || []).map(e => e.effort).filter(e => EFFORT_LABELS[e]), defaultEffort: m.default_reasoning_level,
  }));
}
// 메뉴 줄: '› 3. GPT-6.2-Astra (current)  설명…' → {selected, label: 'GPT-6.2-Astra (current)  설명…', name: 'GPT-6.2-Astra'}
// Codex 0.17x 후반은 선택 표시가 '»'일 수 있다. 이름 뒤의 두 칸 이상 공백부터는 설명, '(current)'·'(default)'는 떼어 낸다.
function menuRows(screen) {
  return screen.split('\n').map(line => /^\s*([›»])?\s*(\d+)\.\s+(.+?)\s*$/.exec(line)).filter(Boolean)
    .map(m => ({ selected: !!m[1], label: m[3], name: m[3].split(/\s{2,}/)[0].replace(/\s*\((current|default)\)/gi, '').trim() }));
}
// 모델 줄이 이 모델인가: 예전 Codex는 slug('gpt-6-astra'), 0.17x는 표시 이름('GPT-6.3-Astra', 'GPT-6.1 Terra')을 보인다
const norm = (t) => String(t || '').toLowerCase().replace(/\s+/g, '-');
const isModelRow = (model) => (row) => [model.id, model.label, model.name].filter(Boolean).some((n) => norm(row.name) === norm(n) || norm(row.name.split(/\s/)[0]) === norm(n));
// Codex가 일하는 중이거나 메뉴가 열려 있거나 입력칸에 쓰던 글이 있으면 명령을 보내지 않는다(placeholder 문구는 빈 입력으로 본다)
const PLACEHOLDERS = ['Ask Codex to do anything', 'Find and fix a bug in @filename', 'Explain this codebase', 'Implement {feature}', 'Improve documentation in @filename', 'Write tests for @filename', 'Summarize recent commits', 'Run /review on my current changes'];
function assertIdle(screen, what) {
  if (/esc to interrupt|Select Model|Select Reasoning|Advanced Reasoning|Update Model Permissions|Enable full access|Press enter to confirm/i.test(screen)) throw new Error('Wait for Codex to finish or close its current menu');
  const input = [...screen.matchAll(/^\s*[›»]\s*(.*)$/gm)].pop();
  if (!input || (input[1].trim() && !PLACEHOLDERS.includes(input[1].trim()))) throw new Error(`Clear the Codex input before changing its ${what}`);
}
async function change(ctx, model, effort) {
  const key = (...keys) => ctx.ch.tmux(['send-keys', '-t', ctx.target, ...keys]);
  const wait = async predicate => {
    for (let i = 0; i < 20; i++) { const s = await ctx.ch.captureScreen(); if (predicate(s)) return s; await ctx.ch.delay(150); }
    throw new Error('Codex did not confirm the setting — check the terminal');
  };
  // 보이는 줄에 있으면 그 줄로 옮겨 Enter. 목록이 길어 화면 밖이면 한 칸씩 내려 가며 찾는다(끝까지 없으면 실패).
  const move = async (screen, predicate) => {
    for (let step = 0; step < 40; step++) {
      const rows = menuRows(screen), from = rows.findIndex(r => r.selected), to = rows.findIndex(predicate);
      if (from < 0) break;
      if (to >= 0) { if (to !== from) await key(...Array(Math.abs(to - from)).fill(to > from ? 'Down' : 'Up')); return true; }
      if (from === rows.length - 1 && !/^\s*↓\s*$/m.test(screen) && step) break;
      await key('Down'); await ctx.ch.delay(80); screen = await ctx.ch.captureScreen();
    }
    return false;
  };
  const choose = async (screen, predicate) => {
    if (!(await move(screen, predicate))) throw new Error('The requested option is not available in the Codex menu');
    await key('Enter');
  };
  const isEffort = (r) => r.name === EFFORT_LABELS[effort];
  const before = await ctx.ch.captureScreen();
  assertIdle(before, 'model');
  // Type the command: pasted slash commands may be treated as ordinary prompts.
  await ctx.ch.tmux(['send-keys', '-t', ctx.target, '-l', '/model']);
  await ctx.ch.delay(200); await key('Enter');
  let screen = await wait(s => s.includes('Select Model and Effort'));
  await choose(screen, isModelRow(model));
  screen = await wait(s => /Select Reasoning Level for /.test(s));
  // Codex 0.17x는 Max·Ultra를 'More reasoning…' 아래(Advanced Reasoning)에 둔다
  if (!menuRows(screen).some(isEffort) && menuRows(screen).some(r => /^More reasoning/i.test(r.name))) {
    await choose(screen, r => /^More reasoning/i.test(r.name));
    screen = await wait(s => /Advanced Reasoning/.test(s));
  }
  await choose(screen, isEffort);
  const confirmation = `Model changed to ${model.id} ${effort}`;
  await wait(s => !s.includes('Select Reasoning Level') && s.split(confirmation).length > before.split(confirmation).length);
  return { ok: true, model: { changed: true, id: model.id, name: model.name }, effort: { changed: true, level: effort } };
}
module.exports = { models, change, menuRows, assertIdle };
