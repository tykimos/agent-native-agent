const { test } = require('node:test');
const assert = require('node:assert/strict');
const { change } = require('./codex-settings');
const model = { id: 'gpt-5.5', name: 'GPT-5.5' };
function fixture(screens) {
  const calls = [];
  return { calls, ctx: { target: 'test', ch: { captureScreen: async () => screens.length > 1 ? screens.shift() : screens[0], delay: async () => {}, tmux: async args => calls.push(args) } } };
}
test('navigates the actual model and reasoning menus and confirms the change', async () => {
  const f = fixture(['› Ask Codex to do anything', 'Select Model and Effort\n› 1. gpt-6-astra (current)\n  2. gpt-5.5 Legacy', 'Select Reasoning Level for gpt-5.5\n› 1. Low\n  2. Medium (default)', '• Model changed to gpt-5.5 medium\n› Ask Codex to do anything']);
  const out = await change(f.ctx, model, 'medium');
  assert.equal(out.model.id, model.id);
  assert.equal(out.effort.level, 'medium');
  assert.deepEqual(f.calls[0], ['send-keys', '-t', 'test', '-l', '/model']);
  assert.equal(f.calls.filter(c => c.includes('Down')).length, 2);
});
test('does not overwrite drafts or send commands while working', async () => {
  for (const screen of ['› My unsent text', '› Implement my feature', 'Working (esc to interrupt)\n› Ask Codex to do anything']) {
    const f = fixture([screen]); await assert.rejects(change(f.ctx, model, 'medium')); assert.equal(f.calls.length, 0);
  }
});
test('does not claim success without a confirmation', async () => {
  const f = fixture(['› Ask Codex to do anything', 'Select Model and Effort\n› 1. gpt-5.5', 'Select Reasoning Level for gpt-5.5\n› 1. Medium', 'Error: model unavailable']);
  await assert.rejects(change(f.ctx, model, 'medium'), /did not confirm/);
});
test('Codex 0.17x: picks a model by its display name and finds Max under More reasoning', async () => {
  const m = { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', label: 'GPT-6.3-Astra' };
  const f = fixture(['» Ask Codex to do anything\n  GPT-6.2-Astra high · ~/x',
    'Select Model and Effort\n  1. GPT-6.3-Astra            Our most capable model.\n  2. GPT-6.2-Sol              Fast.\n› 3. GPT-6.2-Astra (current)  Previous generation.\n  4. GPT-6.1 Terra            Efficient.',
    'Select Reasoning Level for GPT-6.3-Astra\n  1. Low               Fast\n› 2. Medium (default)  Balanced\n  3. High              Deep\n  4. Extra high        Deeper\n  5. Persistent        Long-running\n  6. More reasoning…   Max and Ultra',
    'Advanced Reasoning\n› 1. Max    For difficult problems\n  2. Ultra  Multiple agents',
    '• Model changed to gpt-6.3-astra max\n» Ask Codex to do anything']);
  const out = await change(f.ctx, m, 'max');
  assert.equal(out.effort.level, 'max');
  const keys = f.calls.filter(c => c[0] === 'send-keys' && c[3] !== '-l').map(c => c.slice(3).join(' '));
  assert.deepEqual(keys, ['Enter', 'Up Up', 'Enter', 'Down Down Down Down', 'Enter', 'Enter']);
});
test('reads model and effort from the Codex status line', () => {
  const { parseCodexStatus } = require('./agent-log');
  assert.deepEqual(parseCodexStatus('› hi\n  GPT-6.3-Astra persistent · ~/ana/base-ana\n  ← for agents'), { model: 'gpt-6.3-astra', effort: 'persistent' });
  assert.deepEqual(parseCodexStatus('  GPT-6.1 Terra default · ~/x'), { model: 'gpt-6.1-terra', effort: '' });
  assert.equal(parseCodexStatus('no status here'), null);
});
