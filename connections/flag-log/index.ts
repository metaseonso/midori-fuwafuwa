// Wiring only: the drift-watch on the bus, and each flag.raised handed to the sink app/ opened.

import type { Bus, Event } from '../../laws/data/index.ts';
import { createDriftWatch, type DriftWatch } from '../../components/drift-watch/index.ts';

export interface FlagLog {
  watch: DriftWatch;
  stop(): void;
}

export function connect(bus: Bus, sink: (line: string) => void): FlagLog {
  const watch = createDriftWatch(bus);
  const off = bus.subscribe('flag.raised', (event: Event) => {
    sink(`${event.seq} ${event.verb} ${event.target.id} ${JSON.stringify(event.payload)}`);
  });
  return {
    watch,
    stop: () => {
      off();
      watch.stop();
    },
  };
}
