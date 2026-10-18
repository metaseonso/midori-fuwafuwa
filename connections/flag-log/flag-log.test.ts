import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { golden } from '../../laws/test/index.ts';
import { createBus, fixedClock, sequentialIds, type Draft } from '../../laws/data/index.ts';
import { connect } from './index.ts';

const DAY = 24 * 3_600_000;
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

test('flag-log hands each raised flag to the sink', () => {
  const bus = createBus(fixedClock(EPOCH, 31 * DAY), sequentialIds());
  const lines: string[] = [];
  const log = connect(bus, (line) => lines.push(line));
  bus.append(advanced('tag-1', 'applied'));
  bus.append(advanced('tag-2', 'quoted'));
  assert.deepEqual(lines, ['3 flag.raised tag-1 {"tag":"tag-1","kind":"Hibernating","hours":744}']);
  log.stop();
  bus.append(advanced('tag-3', 'inquired'));
  assert.equal(lines.length, 1);
  golden('flag-log-lines', lines, join(import.meta.dirname, 'golden'));
});
