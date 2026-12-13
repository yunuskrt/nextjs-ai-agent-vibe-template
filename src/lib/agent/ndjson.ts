import type { AgentEvent } from '@/lib/agent/types';

export const encodeEvent = (event: AgentEvent) => JSON.stringify(event) + '\n';

// Complete lines only; the trailing partial line waits for the next chunk
export const splitLines = (buffer: string) => {
  const lines = buffer.split('\n');
  const rest = lines.pop() ?? '';
  return { lines: lines.filter((line) => line.trim()), rest };
};

export const readEvents = async (
  body: ReadableStream<Uint8Array>,
  onEvent: (event: AgentEvent) => void,
) => {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const { lines, rest } = splitLines(
      buffer + decoder.decode(value, { stream: true }),
    );
    buffer = rest;
    for (const line of lines) onEvent(JSON.parse(line) as AgentEvent);
  }
};
