import test from 'node:test';
import assert from 'node:assert/strict';
import { CorrelationLedger } from '../src/correlation.mjs';

const session = '11111111-1111-4111-8111-111111111111';
const otherSession = '22222222-2222-4222-8222-222222222222';

test('deduplicates within a session without conflating other sessions', () => {
  const ledger = new CorrelationLedger();
  assert.equal(ledger.reserve(session, 'request:1', 100, 50), 'reserved');
  assert.equal(ledger.reserve(session.toUpperCase(), 'request:1', 100, 50), 'duplicate');
  assert.equal(ledger.reserve(otherSession, 'request:1', 100, 50), 'reserved');
});

test('timeout preserves unknown and never permits a blind retry', () => {
  const ledger = new CorrelationLedger();
  ledger.reserve(session, 'request:1', 100, 50);
  assert.equal(ledger.expire(149), 0);
  assert.equal(ledger.expire(150), 1);
  assert.equal(ledger.state(session, 'request:1'), 'unknown');
  assert.equal(ledger.reserve(session, 'request:1', 151, 50), 'duplicate');
  assert.throws(() => ledger.finish(session, 'request:1', 'accepted', 151), { message: 'Invalid transition' });
});

test('a late completion is unknown even when expiry has not run', () => {
  const ledger = new CorrelationLedger();
  ledger.reserve(session, 'late', 100, 50);
  assert.throws(() => ledger.finish(session, 'late', 'accepted', 150), { message: 'Attempt timed out' });
  assert.equal(ledger.state(session, 'late'), 'unknown');
  assert.equal(ledger.reserve(session, 'late', 151, 50), 'duplicate');
});

test('resolution wins over late events, including resolution before reservation', () => {
  const ledger = new CorrelationLedger();
  ledger.resolve(session, 'early');
  assert.equal(ledger.reserve(session, 'early', 100, 50), 'duplicate');
  ledger.reserve(session, 'later', 100, 50);
  ledger.resolve(session, 'later');
  assert.equal(ledger.expire(150), 0);
  assert.equal(ledger.state(session, 'later'), 'resolved');
  assert.throws(() => ledger.finish(session, 'later', 'accepted', 101), { message: 'Invalid transition' });
});

test('accepted and failed results are explicit and cannot be re-reserved', () => {
  const ledger = new CorrelationLedger();
  for (const outcome of ['accepted', 'failed', 'unknown']) {
    ledger.reserve(session, outcome, 0, 1);
    ledger.finish(session, outcome, outcome, 0);
    assert.equal(ledger.state(session, outcome), outcome);
    assert.equal(ledger.reserve(session, outcome, 1, 1), 'duplicate');
  }
});

test('rejects invalid IDs, times, states and capacity without echoing input', () => {
  const ledger = new CorrelationLedger(1);
  assert.throws(() => ledger.reserve(session, 'secret value', 0, 1), { message: 'Invalid correlation ID' });
  assert.throws(() => ledger.reserve(session, 'ok', 0, 0), { message: 'Invalid timeout' });
  assert.throws(() => ledger.expire(-1), { message: 'Invalid time' });
  assert.throws(() => ledger.finish(session, 'ok', 'retry', 0), { message: 'Invalid outcome' });
  ledger.reserve(session, 'ok', 0, 1);
  assert.throws(() => ledger.resolve(session, 'other'), { message: 'Correlation capacity exceeded' });
  assert.equal(ledger.state(session, 'ok'), 'pending');
});
