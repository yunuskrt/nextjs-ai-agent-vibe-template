import { describe, expect, it } from 'vitest';
import { encodeEvent, readEvents, splitLines } from '@/lib/agent/ndjson';
import type { AgentEvent } from '@/lib/agent/types';

const streamOf = (chunks: string[]) =>
  new ReadableStream<Uint8Array>({
    start(controller) {
      const encoder = new TextEncoder();
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });

describe('splitLines', () => {
  it('keeps the trailing partial line', () => {
    expect(splitLines('a\n\nb\nc')).toEqual({ lines: ['a', 'b'], rest: 'c' });
  });
});

describe('readEvents', () => {
  it('parses events split across chunks', async () => {
    const wire =
      encodeEvent({ type: 'text', delta: 'Hi' }) +
      encodeEvent({ type: 'done' });
    const events: AgentEvent[] = [];
    await readEvents(streamOf([wire.slice(0, 10), wire.slice(10)]), (e) =>
      events.push(e),
    );
    expect(events).toEqual([{ type: 'text', delta: 'Hi' }, { type: 'done' }]);
  });
});
