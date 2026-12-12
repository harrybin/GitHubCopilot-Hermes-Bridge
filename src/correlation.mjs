const SESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const REQUEST_ID = /^[a-z0-9._:-]{1,128}$/i;
const OUTCOMES = new Set(['accepted', 'failed', 'unknown']);

function keyFor(sessionId, requestId) {
  if (typeof sessionId !== 'string' || !SESSION_ID.test(sessionId) ||
      typeof requestId !== 'string' || !REQUEST_ID.test(requestId)) {
    throw new Error('Invalid correlation ID');
  }
  return JSON.stringify([sessionId.toLowerCase(), requestId]);
}

function time(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid time');
  return value;
}

// This in-memory ledger does not authorize or send notifications.
export class CorrelationLedger {
  #entries = new Map();
  #capacity;

  constructor(capacity = 1000) {
    if (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 10000) {
      throw new Error('Invalid capacity');
    }
    this.#capacity = capacity;
  }

  reserve(sessionId, requestId, now, timeoutMs) {
    const key = keyFor(sessionId, requestId);
    time(now);
    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60000 ||
        !Number.isSafeInteger(now + timeoutMs)) {
      throw new Error('Invalid timeout');
    }
    if (this.#entries.has(key)) return 'duplicate';
    this.#add(key, { state: 'pending', deadline: now + timeoutMs });
    return 'reserved';
  }

  finish(sessionId, requestId, outcome, now) {
    const key = keyFor(sessionId, requestId);
    if (!OUTCOMES.has(outcome)) throw new Error('Invalid outcome');
    time(now);
    const entry = this.#entries.get(key);
    if (!entry || entry.state !== 'pending') throw new Error('Invalid transition');
    if (now >= entry.deadline) {
      entry.state = 'unknown';
      delete entry.deadline;
      throw new Error('Attempt timed out');
    }
    entry.state = outcome;
    delete entry.deadline;
  }

  resolve(sessionId, requestId) {
    const key = keyFor(sessionId, requestId);
    const entry = this.#entries.get(key);
    if (!entry) {
      this.#add(key, { state: 'resolved' });
      return;
    }
    entry.state = 'resolved';
    delete entry.deadline;
  }

  expire(now) {
    time(now);
    let expired = 0;
    for (const entry of this.#entries.values()) {
      if (entry.state === 'pending' && entry.deadline <= now) {
        entry.state = 'unknown';
        delete entry.deadline;
        expired++;
      }
    }
    return expired;
  }

  state(sessionId, requestId) {
    return this.#entries.get(keyFor(sessionId, requestId))?.state ?? null;
  }

  #add(key, entry) {
    if (this.#entries.size >= this.#capacity) throw new Error('Correlation capacity exceeded');
    this.#entries.set(key, entry);
  }
}
