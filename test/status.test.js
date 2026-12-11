import { execFileSync, spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../src/status.js', import.meta.url));

test('reports the disabled prototype without starting a service', () => {
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(output.trim(), 'Bridge status: disabled. Notification observation and delivery are not implemented.');
});

test('rejects unsupported arguments', () => {
  const result = spawnSync(process.execPath, [script, '--start'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /does not accept arguments/);
});
