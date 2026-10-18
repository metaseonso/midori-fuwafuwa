import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { golden } from '../../laws/test/index.ts';
import { createBus, fixedClock, sequentialIds, type Draft } from '../../laws/data/index.ts';
import { createDriftWatch } from './index.ts';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** 2024-01-01T00:00:00Z. */
const EPOCH = 1_704_067_200_000;

function advanced(tag: string, value: string): Draft {
  return {
    source: { id: 'actor-5', states: {} },
    target: { id: 'actor-1', states: { [tag]: value } },
    verb: 'state.advanced',
    payload: { tag, value },
    causedBy: 'actor-5',
  };
}

test('drift-watch flags a tag that sat still for thirty days, once', () => {
  const bus = createBus(fixedClock(EPOCH, 31 * DAY), sequentialIds());
  const watch = createDriftWatch(bus);
  bus.append(advanced('tag-1', 'applied'));
  bus.append(advanced('tag-2', 'quoted'));
  bus.append(advanced('tag-2', 'invoiced'));
  assert.deepEqual(
    bus.read().map((e) => e.verb),
    ['state.advanced', 'state.advanced', 'flag.raised', 'state.advanced'],
  );
  const flag = bus.read()[2];
  assert.equal(flag?.target.id, 'tag-1');
  assert.deepEqual(flag?.payload, { tag: 'tag-1', kind: 'Hibernating', hours: 31 * 24 });
  assert.equal(watch.watched().get('tag-1'), 93 * 24);
  watch.stop();
  golden('drift-watch-log', bus.read(), join(import.meta.dirname, 'golden'));
});

test('drift-watch refuses a state.advanced without a tag', () => {
  const bus = createBus(fixedClock(EPOCH, HOUR), sequentialIds());
  createDriftWatch(bus);
  const draft = advanced('tag-1', 'applied');
  assert.throws(() => bus.append({ ...draft, payload: { value: 'applied' } }), /carries no payload.tag/);
});
