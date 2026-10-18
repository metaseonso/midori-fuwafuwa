// Watches state.advanced. When another tag has sat still for the hibernating tier, raises flag.raised on it, once.
// Time comes from the events; nothing here reads a clock.

import type { Bus, Event } from '../../laws/data/index.ts';
import { drift, tier } from '../../laws/data/index.ts';

export interface DriftWatch {
  /** Hours since each watched tag last moved, as of the last event seen. */
  watched(): ReadonlyMap<string, number>;
  stop(): void;
}

const SELF = 'component:drift-watch';

export function createDriftWatch(bus: Bus): DriftWatch {
  const lastMoved = new Map<string, number>();
  const flagged = new Set<string>();
  let now = 0;
  const off = bus.subscribe('state.advanced', (event: Event) => {
    const tag = event.payload['tag'];
    if (typeof tag !== 'string' || tag.length === 0) {
      throw new Error(`drift-watch: state.advanced #${event.seq} carries no payload.tag`);
    }
    now = event.at;
    lastMoved.set(tag, event.at);
    flagged.delete(tag);
    for (const [other, at] of lastMoved) {
      if (other === tag || flagged.has(other)) continue;
      const hours = drift(at, now);
      if (tier(hours) !== 'hibernating') continue;
      flagged.add(other);
      bus.append({
        source: { id: SELF, states: {} },
        target: { id: other, states: {} },
        verb: 'flag.raised',
        payload: { tag: other, kind: 'Hibernating', hours: Math.floor(hours) },
        causedBy: SELF,
      });
    }
  });
  return {
    watched: () => new Map([...lastMoved].map(([tag, at]) => [tag, drift(at, now)])),
    stop: off,
  };
}
