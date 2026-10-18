## What

Builds the drift-watch on the bus and hands every raised flag to the sink the root opened.

## Where

`connections/flag-log/index.ts`: `connect(bus, sink)` with `watch` and `stop()`.

## When

When `drift-watch.flag.raised` fires; it carries the event to the outside world through the sink.
