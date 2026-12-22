'use strict';
// agent-log.js — Claude Code 세션의 구조화된 대화 기록(~/.claude/projects/<cwd>/<session>.jsonl)을 채팅 항목으로 바꾼다.
//
// 채널 코어의 원장은 tmux 화면을 긁어 만든 것이라, 도구 출력·diff·줄바꿈이 본문에 섞인다. Claude Code는 같은 대화를
// 구조화된 JSONL로 남기므로, 대상 세션이 Claude Code면 그 파일을 읽어 Claude 앱과 같은 모양
// (사용자 말풍선 · 응답 본문 · 'Ran 3 commands ›' 도구 묶음 · 이미지)으로 그릴 수 있다.
// 주입·바쁨·다이얼로그는 여전히 채널 코어가 맡는다 — 여기는 읽기 전용 표시 계층이다.
//
// 세션 찾기: tmux 팬의 현재 경로 → ~/.claude/projects/<경로의 비영숫자를 '-'로> → 그 팬의 대화 *.jsonl.
//   어느 대화인가: ① 팬에서 도는 claude 프로세스의 ~/.claude/sessions/<pid>.json(Claude Code가 남기는 sessionId)
//   ② 팬 옵션 @ana_session_id(실행기가 남긴 것) ③ 둘 다 없으면 그 폴더에서 가장 최근에 바뀐 *.jsonl.
//   한 폴더에서 Claude 세션 여럿(예: <이름>-ana-claude-1·-2, 사람별 세션)이 돌 때 ③만 쓰면 모든 세션이 같은 대화를 보였다.
// Codex 세션이면 ~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl(첫 줄 session_meta.cwd가 팬 경로와 같은 가장 최근 파일)을
// 같은 항목 모양으로 바꾼다 — 사용자 메시지·응답·명령 실행·파일 변경·웹 검색, 그리고 token_count의 요금제 한도.
// 증분 읽기: 파일 오프셋을 기억해 새로 붙은 줄만 파싱한다. 항목이 나중에 바뀌면(도구 결과 도착) rev를 올려
// 클라이언트가 since=rev로 바뀐 것만 받아 id로 덮어쓴다.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');

const MAX_RESULT = 4000;          // 도구 결과 본문 상한(화면용)
// Claude Code의 설정 폴더 — 기본은 ~/.claude. 세션마다 다른 계정을 쓰면 CLAUDE_CONFIG_DIR로 바뀐다(채팅 세션 목록의 + New session · docs/multi-account.md).
// 대화 기록(projects/), 실행 중 세션(sessions/<pid>.json), 로그인은 모두 그 폴더 안에 있다.
const DEFAULT_CLAUDE_DIR = path.join(os.homedir(), '.claude');
// Codex의 홈 폴더 — 기본은 ~/.codex. 세션마다 다른 계정을 쓰면 CODEX_HOME으로 바뀐다(채팅 세션 목록의 + New session)
const DEFAULT_CODEX_HOME = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');

const VERB = {
  Bash: ['Ran', 'command', 'commands'], Read: ['Read', 'file', 'files'], Edit: ['Edited', 'file', 'files'], MultiEdit: ['Edited', 'file', 'files'],
  Write: ['Wrote', 'file', 'files'], NotebookEdit: ['Edited', 'notebook', 'notebooks'], Grep: ['Searched', 'search', 'searches'],
  Glob: ['Searched', 'search', 'searches'], WebFetch: ['Fetched', 'page', 'pages'], WebSearch: ['Searched the web', 'search', 'searches'],
  Task: ['Ran', 'agent', 'agents'], Agent: ['Ran', 'agent', 'agents'], TodoWrite: ['Updated', 'todo list', 'todo lists'],
};
const base = (p) => String(p || '').split('/').pop();
function toolLabel(name, input) {
  const i = input || {};
  const arg = name === 'Bash' ? (i.description || i.command || '')
    : ['Read', 'Edit', 'MultiEdit', 'Write', 'NotebookEdit'].includes(name) ? base(i.file_path || i.notebook_path)
    : ['Grep', 'Glob'].includes(name) ? (i.pattern || '')
    : name === 'WebFetch' ? (i.url || '') : name === 'WebSearch' ? (i.query || '')
    : ['Task', 'Agent'].includes(name) ? (i.description || '') : (i.description || '');
  const verb = (VERB[name] || [name])[0];
  return { verb, arg: String(arg).split('\n')[0].slice(0, 160) };
}
// 사용자 입력에서 에이전트용 부가물을 걷어낸다(시스템 리마인더·슬래시 명령 래퍼 등)
function cleanUser(t) {
  let s = String(t || '');
  s = s.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '');
  const cmd = /<command-name>([\s\S]*?)<\/command-name>/.exec(s);
  if (cmd) { const args = (/<command-args>([\s\S]*?)<\/command-args>/.exec(s) || [])[1] || ''; return `${cmd[1].trim()} ${args.trim()}`.trim(); }
  if (/^\s*<(local-command-stdout|local-command-stderr|bash-stdout|bash-stderr|command-message)>/.test(s)) return '';
  return s.trim();
}
// 에이전트 내부 알림(백그라운드 작업 끝남 등)은 사람의 말이 아니다 — 한 줄 시스템 표시로 바꾼다
// <task-notification><status>completed</status><summary>…</summary>…</task-notification> → 'Background task completed: …'
function systemNotice(text) {
  const t = String(text || '');
  if (!/^\s*<task-notification>/.test(t)) return null;
  const tag = (n) => ((new RegExp(`<${n}>([\\s\\S]*?)</${n}>`).exec(t) || [])[1] || '').trim();
  const status = tag('status'), summary = tag('summary').replace(/\s+/g, ' ').slice(0, 200);
  return `Background task ${status || 'update'}${summary ? ': ' + summary : ''}`;
}
// 'claude-opus-5-5' → 'Opus 5.5', 'claude-haiku-4-5-20251001' → 'Haiku 4.5', 'claude-sonnet-5' → 'Sonnet 5'
function modelName(id) {
  const m = /^claude-([a-z]+)-(\d+(?:-\d+)*?)(?:-\d{8})?$/.exec(String(id || ''));
  return m ? `${m[1][0].toUpperCase()}${m[1].slice(1)} ${m[2].replace(/-/g, '.')}` : String(id || '');
}
// '/model' 결과 줄 → 모델. 'Set model to `Opus 5.6` and saved as …' → 'Opus 5.6', '`claude-opus-5-6`' → 'claude-opus-5-6'. 'Kept model as …'나 다른 글은 ''
function modelFromCommand(text) {
  const m = /^\s*<local-command-stdout>Set model to (?:`([^`\n]+)`|([^\n<]+?)(?= and saved| for this session|\s*<|\s*$))/.exec(String(text || '').replace(/\x1b\[[\d;]*m/g, ''));
  return m ? (m[1] || m[2]).replace(/\s*\([^)]*\)\s*$/, '').trim() : '';
}
// 첫 응답 전(기록에 모델이 없을 때) 선택된 모델 — 시작 옵션 --model, 그다음 설정 파일(프로젝트 local → 프로젝트 → 사용자) 순서.
// 'opus' 같은 별칭은 'Opus'로, 'claude-opus-5-5' 같은 id는 'Opus 5.5'로 보여 준다.
// 별칭이 가리키는 지금 버전 — 대시보드 모델 시트(MODELS)와 같은 표. 첫 응답 전에도 'Opus'가 아니라 'Opus 5.6'로 보인다
const CLAUDE_ALIASES = { opus: 'Opus 5.6', fable: 'Fable 5.2', sonnet: 'Sonnet 5', haiku: 'Haiku 4.5' };
function claudeSelectedModel(start, cwd, configDir = DEFAULT_CLAUDE_DIR) {
  const pretty = (v) => { v = String(v || '').trim().replace(/\[1m\]$/i, ''); return /^[a-z]+$/i.test(v) ? (CLAUDE_ALIASES[v.toLowerCase()] || v[0].toUpperCase() + v.slice(1).toLowerCase()) : modelName(v); };
  const flag = /(?:^|\s)--model(?:=|\s+)["']?([\w.\[\]-]+)/.exec(String(start || ''));
  if (flag) return pretty(flag[1]);
  const files = [cwd && path.join(cwd, '.claude', 'settings.local.json'), cwd && path.join(cwd, '.claude', 'settings.json'), path.join(configDir, 'settings.json')];
  for (const f of files.filter(Boolean)) {
    try { const m = JSON.parse(fs.readFileSync(f, 'utf8')).model; if (typeof m === 'string' && m.trim()) return pretty(m); } catch {}
  }
  return '';
}
// Codex 화면의 상태줄에서 모델(slug로)과 노력. 'GPT-6.1 Terra low · ~/x' → {model: 'gpt-6.1-terra', effort: 'low'}. 'default'·'auto'는 노력 없음
function parseCodexStatus(screen) {
  const lines = String(screen).split('\n').map((l) => l.replace(/\u00A0/g, ' ').trim()).filter(Boolean).slice(-6);
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = /^(gpt-[\w.]+(?:[ -][A-Za-z][\w.]*)*)\s+(none|minimal|low|medium|high|xhigh|persistent|max|ultra|default|auto)\s+·\s/i.exec(lines[i]);
    if (m) return { model: m[1].toLowerCase().replace(/\s+/g, '-'), effort: /^(default|auto)$/i.test(m[2]) ? '' : m[2].toLowerCase() };
  }
  return null;
}
// 'gpt-6-astra' → 'GPT-6 Astra', 'gpt-5.6-sol' → 'GPT-5.6 Sol'
function codexModelName(id) {
  const m = /^gpt-([\d.]+)(?:-(.+))?$/i.exec(String(id || ''));
  return m ? `GPT-${m[1]}${m[2] ? ' ' + m[2].split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : ''}` : String(id || '');
}
// Codex rate_limits → {fiveHour, week}: 창 길이(분)로 구분한다(300분 ≈ 5시간, 10080분 = 7일)
function codexLimits(rl) {
  const out = { available: true, fiveHour: null, week: null };
  for (const w of [rl && rl.primary, rl && rl.secondary]) {
    if (!w || !Number.isFinite(w.used_percent)) continue;
    const v = { percent: Math.round(w.used_percent), resetsAt: w.resets_at ? new Date(w.resets_at * 1000).toISOString() : null };
    if (w.window_minutes <= 360) out.fiveHour = v; else out.week = v;
  }
  return out.fiveHour || out.week ? out : null;
}
// 이 경로(cwd)에서 가장 최근에 쓰인 Codex rollout.
// Codex는 세션을 '시작한 날짜' 폴더(YYYY/MM/DD)에 파일을 만들고 그 뒤로도 같은 파일에 이어 쓴다. 그래서 날짜 폴더가
// 아니라 파일 수정 시각으로 찾는다(예전엔 최근 7일 폴더만 봐서, 일주일 넘게 켜 둔 세션의 대화·모델·사용량이 사라졌다).
function codexRolloutFiles(home = DEFAULT_CODEX_HOME) {
  const files = [], CODEX_SESSIONS = path.join(home, 'sessions');
  const ls = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }); } catch { return []; } };
  for (const y of ls(CODEX_SESSIONS)) if (y.isDirectory()) for (const m of ls(path.join(CODEX_SESSIONS, y.name))) if (m.isDirectory())
    for (const d of ls(path.join(CODEX_SESSIONS, y.name, m.name))) if (d.isDirectory()) {
      const dir = path.join(CODEX_SESSIONS, y.name, m.name, d.name);
      for (const f of ls(dir)) if (f.isFile() && f.name.startsWith('rollout-') && f.name.endsWith('.jsonl')) {
        try { files.push({ f: path.join(dir, f.name), m: fs.statSync(path.join(dir, f.name)).mtimeMs }); } catch {}
      }
    }
  return files.sort((a, b) => b.m - a.m);
}
function rolloutCwd(f) {
  // 첫 줄(session_meta)은 지시문까지 담겨 길 수 있다 → 앞부분에서 cwd만 뽑는다
  try {
    const fd = fs.openSync(f, 'r');
    try { const buf = Buffer.alloc(64 * 1024); const n = fs.readSync(fd, buf, 0, buf.length, 0); const head = buf.toString('utf8', 0, n);
      if (!/^\{"timestamp":[^\n]*"type":"session_meta"|^\{[^\n]*"type":"session_meta"/.test(head)) return null;
      const m = /"cwd":"((?:[^"\\]|\\.)*)"/.exec(head); return m ? JSON.parse(`"${m[1]}"`) : null; }
    finally { fs.closeSync(fd); }
  } catch { return null; }
}
function findCodexRollout(cwd, home) {
  for (const { f } of codexRolloutFiles(home)) if (rolloutCwd(f) === cwd) return f;
  return null;
}
// 대화 항목 나누어 주기 — since(rev)면 바뀐 것만, 아니면 before 위치 앞의 limit개(없으면 맨 끝 limit개)
function pageItems(all, since, limit = 40, before) {
  limit = Math.max(1, Math.min(200, Number(limit) || 40));
  if (since > 0) return { items: all.filter((x) => x.rev > since), page: {} };
  const end = Number.isFinite(before) ? Math.max(0, Math.min(before, all.length)) : all.length;
  const oldest = Math.max(0, end - limit);
  return { items: all.slice(oldest, end), page: { oldest, older: oldest > 0, total: all.length } };
}
const resultText = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.filter((x) => x.type === 'text').map((x) => x.text).join('\n') : '');

// Claude Code인지: tmux가 보이는 프로세스 이름이 예전엔 'claude'(macOS에선 'claude.exe')였고, 2.1.3xx부터는 버전 번호('2.1.316')다.
// 버전 번호 모양이어도 다른 에이전트를 띄운 팬(시작 명령에 codex 등)이면 아니다.
function isClaudeCommand(cmd, start = '') {
  const c = String(cmd || '');
  if (/claude/i.test(c)) return true;
  return /^\d+\.\d+\.\d+/.test(c) && !/\b(codex|gemini|aider)\b/i.test(String(start || ''));
}

function createAgentLog({ socket = '' } = {}) {
  const logs = new Map();       // file → 파서 상태
  const where = new Map();      // target → {file, cwd, at}

  function tmuxInfo(target) {
    return new Promise((resolve) => {
      const args = [...(socket ? ['-L', socket] : []), 'display-message', '-p', '-t', target, '#{pane_current_path}\t#{pane_current_command}\t#{pane_start_command}\t#{pane_pid}\t#{@ana_session_id}'];
      execFile('tmux', args, { timeout: 3000 }, (err, out) => {
        if (err) return resolve(null);
        const [cwd, cmd, start, pid, sid] = String(out).replace(/\n$/, '').split('\t');
        resolve({ cwd, cmd, start: start || '', pid: pid || '', sid: sid || '' });
      });
    });
  }
  // 팬의 프로세스들(팬 자신, 자식, 손자) — 셸에서 claude를 쳤으면 claude는 셸의 자식, 실행기가 exec 했으면 팬 자신
  async function paneProcs(panePid) {
    if (!/^\d+$/.test(String(panePid || ''))) return [];
    const kids = await childPids(panePid);
    return [String(panePid), ...kids, ...(await Promise.all(kids.map(childPids))).flat()];
  }
  // 프로세스 환경변수 하나 — Linux는 /proc/<pid>/environ, macOS는 ps eww(같은 사용자 프로세스만 보인다)
  function procEnv(pid, name) {
    if (process.platform === 'linux') {
      try { const kv = fs.readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0').find((x) => x.startsWith(name + '=')); return Promise.resolve(kv ? kv.slice(name.length + 1) : null); } catch { return Promise.resolve(null); }
    }
    return new Promise((resolve) => execFile('ps', ['eww', '-o', 'command=', '-p', String(pid)], { timeout: 2000 }, (err, out) => {
      if (err) return resolve(null);
      const m = new RegExp(`(?:^|\\s)${name}=(\\S+)`).exec(String(out)); resolve(m ? m[1] : null);
    }));
  }
  // tmux 세션 환경변수(tmux new -e NAME=… 또는 set-environment로 넣은 것) — 없으면 null
  function tmuxEnv(target, name) {
    return new Promise((resolve) => execFile('tmux', [...(socket ? ['-L', socket] : []), 'show-environment', '-t', String(target).split(':')[0], name], { timeout: 2000 }, (err, out) => {
      const m = !err && /^([^=\n]+)=(.*)$/m.exec(String(out)); resolve(m && m[1] === name ? m[2] : null);
    }));
  }
  // 이 팬의 Claude Code가 쓰는 설정 폴더: 프로세스 환경 → tmux 세션 환경 → ~/.claude.
  // explicit = CLAUDE_CONFIG_DIR이 정해져 있는지(macOS 키체인 항목 이름이 이것에 따라 달라진다)
  // 이 팬의 Codex가 쓰는 홈 폴더: 프로세스 환경 → tmux 세션 환경 → ~/.codex
  async function codexHome(target, panePid) {
    for (const pid of await paneProcs(panePid)) { const v = await procEnv(pid, 'CODEX_HOME'); if (v) return { dir: v, explicit: true }; }
    const t = await tmuxEnv(target, 'CODEX_HOME');
    return t ? { dir: t, explicit: true } : { dir: DEFAULT_CODEX_HOME, explicit: false };
  }
  async function claudeConfig(target, panePid) {
    for (const pid of await paneProcs(panePid)) { const v = await procEnv(pid, 'CLAUDE_CONFIG_DIR'); if (v !== null && v !== undefined) return { dir: v || DEFAULT_CLAUDE_DIR, explicit: !!v }; }
    const t = await tmuxEnv(target, 'CLAUDE_CONFIG_DIR');
    return t ? { dir: t, explicit: true } : { dir: DEFAULT_CLAUDE_DIR, explicit: false };
  }
  // 팬에서 도는 Claude Code의 sessionId — 팬 프로세스와 그 자식들 중 <설정 폴더>/sessions/<pid>.json 이 있는 것.
  // (셸에서 claude 를 친 팬이면 claude 는 셸의 자식이다. 실행기가 exec 하면 팬 프로세스 자신이다.)
  function childPids(pid) {
    return new Promise((resolve) => execFile('pgrep', ['-P', String(pid)], { timeout: 2000 }, (err, out) => resolve(err ? [] : String(out).split(/\s+/).filter(Boolean))));
  }
  async function claudeSessionId(panePid, cwd, configDir = DEFAULT_CLAUDE_DIR) {
    for (const pid of await paneProcs(panePid)) {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(configDir, 'sessions', `${pid}.json`), 'utf8'));
        if (j && j.sessionId && (!j.cwd || !cwd || j.cwd === cwd)) return String(j.sessionId);
      } catch {}
    }
    return '';
  }
  // 대상 세션의 기록 파일. Claude Code가 아니면 null(→ 화면은 기존 원장으로 그린다)
  async function resolve(target) {
    const hit = where.get(target);
    if (hit && Date.now() - hit.at < 5000) return hit;
    const info = await tmuxInfo(target);
    let file = null, kind = '', config = null;
    if (info && info.cwd && !isClaudeCommand(info.cmd, info.start) && /codex/i.test(`${info.cmd} ${info.start} ${target}`)) {
      kind = 'codex'; config = await codexHome(target, info.pid); file = findCodexRollout(info.cwd, config.dir);
    } else if (info && isClaudeCommand(info.cmd, info.start) && info.cwd) {
      kind = 'claude';
      config = await claudeConfig(target, info.pid);
      const dir = path.join(config.dir, 'projects', info.cwd.replace(/[^A-Za-z0-9]/g, '-'));
      // 이 팬의 대화부터 — 같은 폴더의 다른 Claude 세션 기록을 집지 않게. 아직 한 마디도 안 한 새 세션은 파일이 없는데,
      // 그때도 그 경로를 쓴다(없으면 빈 대화) — 최근 파일로 넘어가면 남의 대화가 보인다.
      const sid = [await claudeSessionId(info.pid, info.cwd, config.dir), info.sid].find((x) => /^[0-9a-f-]{8,}$/i.test(x || ''));
      if (sid) file = path.join(dir, `${sid}.jsonl`);
      if (!file) try {
        file = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl'))
          .map((f) => ({ f: path.join(dir, f), m: fs.statSync(path.join(dir, f)).mtimeMs }))
          .sort((a, b) => b.m - a.m)[0]?.f || null;
      } catch { file = null; }
    }
    const r = { file, kind, cwd: info && info.cwd, start: (info && info.start) || '', ...(config ? { configDir: config.dir, configExplicit: config.explicit } : {}), at: Date.now() };
    where.set(target, r);
    return r;
  }

  function state(file, kind) {
    if (!logs.has(file)) logs.set(file, { kind: kind || 'claude', offset: 0, rev: 0, items: [], byId: new Map(), tools: new Map(), title: '', session: path.basename(file, '.jsonl'), carry: Buffer.alloc(0), loading: null });
    return logs.get(file);
  }
  // [st.offset, end) 바이트를 읽어 완성된 줄만 넣는다. 줄 경계는 바이트(\n)로 자르므로 청크가 한글 등 여러 바이트 글자 중간에서 끊겨도 깨지지 않는다.
  function ingestRange(st, fd, end) {
    const chunk = Buffer.alloc(end - st.offset);
    fs.readSync(fd, chunk, 0, chunk.length, st.offset);
    const buf = st.carry.length ? Buffer.concat([st.carry, chunk]) : chunk;
    let pos = st.offset - st.carry.length, start = 0;
    for (let nl = buf.indexOf(10, start); nl !== -1; nl = buf.indexOf(10, start)) {
      const len = nl - start + 1;
      if (len > 1) { let j; try { j = JSON.parse(buf.toString('utf8', start, nl)); } catch { j = null; } if (j) (st.kind === 'codex' ? ingestCodex : ingest)(st, j, pos, len); }
      pos += len; start = nl + 1;
    }
    st.carry = Buffer.from(buf.subarray(start));       // 아직 다 안 쓰인 마지막 줄
    st.offset = end;
  }
  // 새로 붙은 줄만 읽는다. 파일이 줄었으면(교체) 처음부터.
  // 읽을 양이 크면(처음 여는 긴 대화) 백그라운드에서 4MB씩 나눠 읽는다 — 서버가 멈추지 않고, 그동안 read()는 진행률을 돌려준다.
  const SYNC_MAX = 4 * 1024 * 1024, SYNC_MAX_GROW = 32 * 1024 * 1024, CHUNK = 4 * 1024 * 1024;
  function update(file, kind) {
    const st = state(file, kind);
    if (st.loading) return st;
    let size; try { size = fs.statSync(file).size; } catch { return st; }
    if (size < st.offset) { logs.delete(file); return update(file, kind); }
    if (size === st.offset) return st;
    // 처음 여는 큰 기록만 뒤에서 나눠 읽는다. 이미 읽던 기록이 자란 것(큰 도구 출력·그림)은 32MB까지 바로 읽는다 — 보던 대화가 '불러오는 중'으로 바뀌지 않게
    if (size - st.offset > (st.offset > 0 ? SYNC_MAX_GROW : SYNC_MAX)) { loadInBackground(file, st, size); return st; }
    const fd = fs.openSync(file, 'r');
    try { ingestRange(st, fd, size); } finally { fs.closeSync(fd); }
    return st;
  }
  function loadInBackground(file, st, size) {
    st.loading = { from: st.offset, done: st.offset, total: size, startedAt: Date.now() };
    const step = () => {
      if (logs.get(file) !== st) return;                 // 그사이 파일이 바뀌어 상태를 버렸다
      let fd;
      try {
        fd = fs.openSync(file, 'r');
        const total = Math.max(st.loading.total, fs.fstatSync(fd).size);   // 읽는 동안 늘어난 만큼도
        st.loading.total = total;
        ingestRange(st, fd, Math.min(st.offset + CHUNK, total));
        st.loading.done = st.offset;
        if (st.offset >= total) st.loading = null;
      } catch { st.loading = null; } finally { if (fd !== undefined) fs.closeSync(fd); }
      if (st.loading) setImmediate(step);
    };
    setImmediate(step);
  }

  const touch = (st, it) => { it.rev = ++st.rev; };
  function push(st, it) { it.idx = st.items.length; st.items.push(it); st.byId.set(it.id, it); touch(st, it); return it; }   // idx = 대화 안 위치(이전 대화 이어 불러오기용)
  const last = (st) => st.items[st.items.length - 1];
  // 이미지는 본문 대신 위치(줄 오프셋·블록 경로)만 기억했다가 요청 때 그 줄만 다시 읽는다
  const imgRef = (off, len, p) => `${off}.${len}.${p.join('-')}`;

  function userItem(st, j, blocks, off, len, pathPrefix, queued) {
    const texts = [], images = [];
    blocks.forEach((b, i) => {
      if (b.type === 'text') texts.push(b.text);
      else if (b.type === 'image') images.push(imgRef(off, len, [...pathPrefix, i]));
    });
    const notice = systemNotice(texts.join('\n'));
    if (notice) { push(st, { id: j.uuid || `u${off}`, kind: 'event', text: notice }); return; }
    const text = cleanUser(texts.join('\n'));
    if (!text && !images.length) return;
    push(st, { id: j.uuid || `u${off}`, kind: 'user', text, images, at: j.timestamp || (j.attachment && j.attachment.timestamp) || '', queued: !!queued });
  }

  function ingest(st, j, off, len) {
    if (j.type === 'ai-title' && j.aiTitle) { st.title = j.aiTitle; st.rev++; return; }
    if (j.isSidechain) return;                                   // 서브에이전트 내부 대화는 숨긴다
    // /model로 바꾸면 다음 답변을 기다리지 않고 바로 새 모델을 보여 준다
    if (j.type === 'user' || (j.type === 'system' && j.subtype === 'local_command')) {
      const c = j.type === 'user' ? j.message && j.message.content : j.content, picked = typeof c === 'string' ? modelFromCommand(c) : '';
      if (picked && picked !== st.model) { st.model = picked; st.rev++; }
    }
    if (j.type === 'attachment' && j.attachment && j.attachment.type === 'queued_command') {
      const p = j.attachment.prompt;
      userItem(st, j, typeof p === 'string' ? [{ type: 'text', text: p }] : (Array.isArray(p) ? p : []), off, len, ['attachment', 'prompt'], true);
      return;
    }
    if (j.type === 'system' && j.subtype === 'compact_boundary') { push(st, { id: j.uuid, kind: 'event', text: 'Earlier conversation was compacted' }); return; }
    if (j.type === 'user' && j.message) {
      if (j.isMeta || j.isCompactSummary) return;
      const c = j.message.content;
      if (typeof c === 'string') { userItem(st, j, [{ type: 'text', text: c }], off, len, ['message', 'content'], false); return; }
      if (!Array.isArray(c)) return;
      // 도구 결과는 해당 도구에 붙인다
      c.forEach((b, i) => {
        if (b.type !== 'tool_result') return;
        const t = st.tools.get(b.tool_use_id); if (!t) return;
        t.tool.done = true; t.tool.isError = !!b.is_error;
        t.tool.result = resultText(b.content).slice(0, MAX_RESULT);
        if (Array.isArray(b.content)) b.content.forEach((x, k) => { if (x.type === 'image') t.tool.images.push(imgRef(off, len, ['message', 'content', i, 'content', k])); });
        touch(st, t.item);
      });
      const rest = c.filter((b) => b.type === 'text' || b.type === 'image');
      if (rest.length && !c.some((b) => b.type === 'tool_result')) {
        if (/^\[Request interrupted by user/.test(resultText(rest))) { push(st, { id: j.uuid, kind: 'event', text: 'Interrupted' }); return; }
        userItem(st, j, c, off, len, ['message', 'content'], false);
      }
      return;
    }
    if (j.type === 'assistant' && j.message && j.message.model && !/synthetic/.test(j.message.model) && j.message.model !== st.model) { st.model = j.message.model; st.rev++; }
    if (j.type === 'assistant' && typeof j.effort === 'string' && j.effort !== st.effort) { st.effort = j.effort; st.rev++; }
    if (j.type === 'assistant' && j.message && Array.isArray(j.message.content)) {
      for (const b of j.message.content) {
        if (b.type === 'text' && b.text.trim()) {
          const prev = last(st);
          // 같은 응답(message.id)의 연속 텍스트는 한 덩어리로
          if (prev && prev.kind === 'assistant' && prev.mid === j.message.id) { prev.text += '\n\n' + b.text; touch(st, prev); }
          else push(st, { id: j.uuid, mid: j.message.id, kind: 'assistant', text: b.text });
        } else if (b.type === 'tool_use') {
          let grp = last(st);
          if (!grp || grp.kind !== 'tools') grp = push(st, { id: `g-${b.id}`, kind: 'tools', tools: [] });
          const tool = { id: b.id, name: b.name, ...toolLabel(b.name, b.input), done: false, isError: false, result: '', images: [] };
          if (b.name === 'Bash' && b.input && typeof b.input.command === 'string') tool.cmd = b.input.command.slice(0, 600);   // 안전 점검용 원문
          grp.tools.push(tool); st.tools.set(b.id, { item: grp, tool }); touch(st, grp);
        }
      }
    }
  }

  // Codex rollout 한 줄 → 항목. item_completed 이벤트만 보면 사용자·응답·도구가 깔끔하게 나뉜다.
  function codexTool(st, id, tool) {
    let grp = last(st);
    if (!grp || grp.kind !== 'tools') grp = push(st, { id: `g-${id}`, kind: 'tools', tools: [] });
    grp.tools.push({ id, images: [], done: true, isError: false, result: '', ...tool }); touch(st, grp);
  }
  function ingestCodex(st, j) {
    const p = j.payload || {};
    if (j.type === 'turn_context' && p.model && p.model !== st.model) { st.model = p.model; st.rev++; }
    if (j.type === 'turn_context') { st.permTc = { approval_policy: p.approval_policy, approvals_reviewer: p.approvals_reviewer, sandbox_policy: p.sandbox_policy }; st.permRev = ++st.rev; }
    if (j.type !== 'event_msg') return;
    if (p.type === 'thread_settings_applied' && p.thread_settings && p.thread_settings.model && p.thread_settings.model !== st.model) { st.model = p.thread_settings.model; st.rev++; }
    if (p.type === 'token_count' && p.rate_limits) { const l = codexLimits(p.rate_limits); if (l) st.limits = l; }
    if (p.type === 'turn_aborted') { push(st, { id: `abort-${p.turn_id}`, kind: 'event', text: 'Interrupted' }); return; }
    if (p.type !== 'item_completed' || !p.item) return;
    const it = p.item, texts = (c) => (Array.isArray(c) ? c.filter((x) => typeof x.text === 'string').map((x) => x.text).join('\n') : '');
    if (it.type === 'UserMessage') { const t = texts(it.content).trim(); if (t) push(st, { id: it.id, kind: 'user', text: t, images: [], at: '' }); }
    else if (it.type === 'AgentMessage') { const t = texts(it.content).trim(); if (t) push(st, { id: it.id, kind: 'assistant', text: t }); }
    else if (it.type === 'CommandExecution') {
      const cmd = Array.isArray(it.command) ? it.command[it.command.length - 1] : String(it.command || '');
      codexTool(st, it.id, { name: 'Bash', verb: 'Ran', arg: String(cmd).split('\n')[0].slice(0, 160), cmd: String(cmd).slice(0, 600), isError: it.exit_code !== 0 && it.exit_code != null,
        result: String(it.formatted_output || it.aggregated_output || '').slice(0, MAX_RESULT) });
    } else if (it.type === 'FileChange') {
      const files = Object.keys(it.changes || {});
      codexTool(st, it.id, { name: 'Edit', verb: 'Edited', arg: files.map(base).join(', ').slice(0, 160),
        result: files.map((f) => `${f}\n${(it.changes[f] && it.changes[f].unified_diff) || ''}`).join('\n').slice(0, MAX_RESULT) });
    } else if (it.type === 'Extension' && /search/.test(it.kind || '')) {
      codexTool(st, it.id, { name: 'WebSearch', verb: 'Searched the web', arg: String(it.query || '').slice(0, 160) });
    }
  }

  // Codex 상태줄('GPT-6.3-Astra high · ~/…', 예전에는 'gpt-6-astra medium · …')이 지금 모델·노력의 진실이다.
  // 기록(rollout)은 첫 응답 뒤에야 생기고, 그 전에는 같은 폴더의 지난 대화가 잡혀 옛 모델을 보인다. 2초 캐시.
  const statusCache = new Map();
  function codexStatus(target) {
    const hit = statusCache.get(target);
    if (hit && Date.now() - hit.at < 2000) return hit.p;
    const p = new Promise((resolve) => execFile('tmux', [...(socket ? ['-L', socket] : []), 'capture-pane', '-p', '-t', String(target)], { timeout: 2000 }, (err, out) => {
      if (err) return resolve(null);
      resolve(parseCodexStatus(String(out)));
    }));
    statusCache.set(target, { at: Date.now(), p });
    return p;
  }

  // API: 바뀐 항목만(since=rev). 처음 요청(since=0)은 최근 limit개만 준다 — 긴 세션도 가볍게.
  // since>0: 바뀐 항목만. before(위치): 그 앞의 limit개(위로 스크롤해 이전 대화). 둘 다 없으면 최근 limit개만 — 긴 세션도 바로 뜬다.
  async function read(target, since, limit = 40, before) {
    const r = await resolve(target);
    const selected = r.kind === 'claude' ? claudeSelectedModel(r.start, r.cwd, r.configDir) : '';
    const sl = r.kind === 'codex' || (!r.file && /codex/i.test(r.start || '')) ? await codexStatus(target) : null;
    if (!r.file) return { available: false, modelName: sl ? codexModelName(sl.model) : selected, ...(sl ? { model: sl.model, effort: sl.effort } : {}) };
    const st = update(r.file, r.kind);
    // 아직 읽는 중이면 항목 대신 진행률만 — 일부만 읽은 상태로 '최근 40개'를 주면 틀린 대화가 보인다
    if (st.loading) return { available: true, loading: { done: st.loading.done - st.loading.from, total: st.loading.total - st.loading.from, ms: Date.now() - st.loading.startedAt },
      kind: st.kind, session: st.session, title: st.title, cwd: r.cwd, rev: 0, items: [] };
    const { items, page } = pageItems(st.items, since, limit, before);
    const model = (st.kind === 'codex' && sl && sl.model) || st.model || '', effort = (st.kind === 'codex' && sl && sl.effort) || st.effort || '';
    return { available: true, kind: st.kind, session: st.session, title: st.title, model, modelName: st.kind === 'codex' ? codexModelName(model) : (modelName(st.model) || selected), effort, limits: st.limits || null, permTc: st.permTc || null, permRev: st.permRev || 0, cwd: r.cwd, rev: st.rev, reset: since > st.rev, ...page, items };
  }
  async function image(target, ref) {
    const r = await resolve(target);
    if (!r.file) return null;
    const m = /^(\d+)\.(\d+)\.([\w-]+)$/.exec(String(ref || '')); if (!m) return null;
    const [off, len] = [Number(m[1]), Number(m[2])];
    if (len > 64 * 1024 * 1024) return null;
    const fd = fs.openSync(r.file, 'r');
    let j; try { const buf = Buffer.alloc(len); fs.readSync(fd, buf, 0, len, off); j = JSON.parse(buf.toString('utf8')); } catch { return null; } finally { fs.closeSync(fd); }
    let node = j; for (const k of m[3].split('-')) { node = node && node[/^\d+$/.test(k) ? Number(k) : k]; }
    const src = node && node.source;
    if (!src || src.type !== 'base64' || !/^image\//.test(src.media_type || '')) return null;
    return { type: src.media_type, data: Buffer.from(src.data, 'base64') };
  }
  // 콤보를 열었을 때 미리 읽어 두기 — 고르는 순간 바로 뜨게. 큰 로그는 백그라운드로 넘어가므로 바로 돌아온다.
  async function prefetch(target) {
    const r = await resolve(target);
    if (!r.file) return { available: false };
    const st = update(r.file, r.kind);
    let size = 0; try { size = fs.statSync(r.file).size; } catch {}
    return { available: true, kind: st.kind, size, loading: !!st.loading, items: st.items.length };
  }
  // 계정을 바꿔 다시 띄운 뒤에는 캐시(5초)를 기다리지 않고 새로 찾는다
  const forget = (target) => { where.delete(target); };
  return { read, image, resolve, prefetch, update, logs, forget };
}

module.exports = { parseCodexStatus, modelFromCommand, createAgentLog, isClaudeCommand, toolLabel, cleanUser, systemNotice, modelName, claudeSelectedModel, codexModelName, codexLimits, findCodexRollout, pageItems };
