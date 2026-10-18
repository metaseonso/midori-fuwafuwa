## What

Raises a flag on a tag whose state has not moved for thirty days.

## Where

`components/drift-watch/index.ts`: `createDriftWatch(bus)` with `watched()` and `stop()`.

## When

When `state.advanced` arrives on the bus; it emits `flag.raised` once per hibernating tag.
