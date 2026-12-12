import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isConfiguredRootId, parseConfig, status } from '../src/policy.mjs';

const project = '11111111-1111-4111-8111-111111111111';
const other = '22222222-2222-4222-8222-222222222222';
const unrelated = '33333333-3333-4333-8333-333333333333';

test('default deny with no selected projects', () => {
  assert.deepEqual(status({ selectedProjectIds: [] }), {
    selectedProjects: 0,
    forwarding: 'disabled',
    reason: 'Unsupported project identity and Pulse ingress adapters',
  });
});

test('selecting projects never enables unverified forwarding', () => {
  assert.equal(status({ selectedProjectIds: [project, other] }).forwarding, 'disabled');
  assert.equal(status({ selectedProjectIds: [project] }).selectedProjects, 1);
});

test('only explicitly configured root IDs match; matches do not enable forwarding', () => {
  const config = { selectedProjectIds: [project, other] };
  assert.equal(isConfiguredRootId(config, project), true);
  assert.equal(isConfiguredRootId(config, other.toUpperCase()), true);
  assert.equal(isConfiguredRootId(config, unrelated), false);
  assert.equal(isConfiguredRootId({ selectedProjectIds: [] }, project), false);
  assert.equal(status(config).forwarding, 'disabled');
  assert.throws(() => isConfiguredRootId(config, 'secret value'), { message: 'Invalid root ID' });
});

test('diagnostic reports a match without exposing the supplied ID or enabling forwarding', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bridge-test-'));
  try {
    const config = join(dir, 'config.json');
    writeFileSync(config, JSON.stringify({ selectedProjectIds: [project] }));
    const output = execFileSync(process.execPath, ['src/status.mjs', config, project], { encoding: 'utf8' });
    const result = JSON.parse(output);
    assert.equal(result.configuredRootId, true);
    assert.equal(result.forwarding, 'disabled');
    assert.equal(output.includes(project), false);
    const nonmatch = execFileSync(process.execPath, ['src/status.mjs', config, unrelated], { encoding: 'utf8' });
    assert.equal(JSON.parse(nonmatch).configuredRootId, false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('diagnostic failures do not expose invalid input', () => {
  const result = spawnSync(process.execPath, ['src/status.mjs', 'config.example.json', 'secret value'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.equal(result.stderr.includes('secret value'), false);
});

test('invalid input fails closed without echoing supplied content', () => {
  for (const input of [null, {}, { selectedProjectIds: ['secret value'] },
    { selectedProjectIds: [project, project.toUpperCase()] },
    { selectedProjectIds: [], repo: 'same repo' }]) {
    assert.throws(() => parseConfig(input), { message: 'Invalid configuration' });
  }
});
