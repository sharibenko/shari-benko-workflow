import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('marker distinguishes success and rejection without copying payload into diagnostics', () => {
  const root = mkdtempSync(join(tmpdir(), 'sbw-marker-'));
  try {
    const markers = join(root, 'markers');
    const receipts = join(root, 'receipts');
    mkdirSync(markers);
    mkdirSync(receipts);
    const script = fileURLToPath(new URL('../scripts/capture-launch-marker.mjs', import.meta.url));
    for (const [session, expected] of [['synthetic', 'succeeded'], ['wrong', 'failed']]) {
      const result = spawnSync(process.execPath, [script, '--synthetic', markers, receipts, 'synthetic'], {
        input: JSON.stringify({ session_id: session, hook_event_name: 'UserPromptSubmit', prompt: 'SECRET_SENTINEL' }),
        encoding: 'utf8', timeout: 5000,
      });
      assert.equal(result.status, expected === 'succeeded' ? 0 : 1);
      assert.equal(result.stdout, '');
      assert.equal(result.stderr, '');
    }
    const texts = readdirSync(markers).map((file) => readFileSync(join(markers, file), 'utf8'));
    assert.equal(texts.length, 4);
    assert.ok(texts.every((text) => !text.includes('SECRET_SENTINEL') && !text.includes(root)));
    assert.deepEqual(texts.map(JSON.parse).filter((entry) => entry.stage === 'finished').map((entry) => entry.outcome).sort(), ['failed', 'succeeded']);
    assert.equal(readdirSync(receipts).length, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
