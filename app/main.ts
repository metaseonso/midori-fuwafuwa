// The composition root: the one place a clock, an id source and I/O handles are made and handed down.

import { createBus, randomIds, systemClock } from '../laws/data/index.ts';
import { connect } from '../connections/flag-log/index.ts';

const clock = systemClock();
const ids = randomIds();
const bus = createBus(clock, ids);
const log = connect(bus, (line) => process.stdout.write(`${line}\n`));

bus.append({
  source: { id: 'actor-root', states: {} },
  target: { id: 'tag-1', states: {} },
  verb: 'state.advanced',
  payload: { tag: 'tag-1', value: 'applied' },
  causedBy: 'actor-root',
});

process.stdout.write(`${bus.read().length} event(s) on the bus, ${log.watch.watched().size} tag(s) watched\n`);
log.stop();
