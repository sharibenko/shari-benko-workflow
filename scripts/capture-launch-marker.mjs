import { openSync, writeFileSync, fsyncSync, closeSync, realpathSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Synthetic diagnostic only. Never persist input, stderr, environment or paths.
export function mark(directory, invocationId, stage, details = {}) {
  const destination = realpathSync(directory);
  for (let parent = destination; ; parent = dirname(parent)) {
    if (existsSync(join(parent, '.git'))) throw new Error('Git destination rejected');
    if (parent === dirname(parent)) break;
  }
  const descriptor = openSync(join(destination, `${invocationId}-${stage}.json`), 'wx', 0o600);
  try {
    writeFileSync(descriptor, `${JSON.stringify({
      schema_version: 1, synthetic_only: true, invocation_id: invocationId,
      recorded_at: new Date().toISOString(), stage, ...details,
    })}\n`);
    fsyncSync(descriptor);
  } finally {
    closeSync(descriptor);
  }
}

async function main() {
  const [mode, markerDirectory, receiptDirectory, sessionId] = process.argv.slice(2);
  if (mode !== '--synthetic' || !markerDirectory || !receiptDirectory || !sessionId) {
    throw new Error('Arguments required');
  }
  const invocationId = randomUUID();
  mark(markerDirectory, invocationId, 'started');
  const child = spawn(process.execPath, [
    fileURLToPath(new URL('./capture-probe.mjs', import.meta.url)),
    '--synthetic', receiptDirectory, sessionId,
  ], { stdio: ['inherit', 'ignore', 'ignore'], windowsHide: true });
  let timedOut = false;
  let launchFailed = false;
  const timer = setTimeout(() => { timedOut = true; child.kill(); }, 1500);
  child.on('error', () => { launchFailed = true; });
  const code = await new Promise((done) => child.once('close', done));
  clearTimeout(timer);
  const outcome = launchFailed ? 'launch_failed' : timedOut ? 'timeout' : code === 0 ? 'succeeded' : 'failed';
  mark(markerDirectory, invocationId, 'finished', { outcome, exit_code: code });
  process.exitCode = outcome === 'succeeded' ? 0 : 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(() => {
    process.stderr.write('Launch diagnostic failed; inspect private evidence.\n');
    process.exitCode = 1;
  });
}
