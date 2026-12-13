import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { defineTool, serializeToolResult } from '@/lib/agent/tools/define-tool';

const echo = defineTool({
  name: 'echo',
  description: 'Returns its input.',
  schema: z.object({ text: z.string().max(5) }),
  execute: ({ text }) => {
    if (text === 'boom') throw new Error('Exploded');
    return { text };
  },
});

describe('defineTool', () => {
  it('builds a JSON Schema without the draft URL', () => {
    expect(echo.parameters).not.toHaveProperty('$schema');
    expect(echo.parameters).toMatchObject({
      type: 'object',
      required: ['text'],
      additionalProperties: false,
    });
  });

  it('runs with valid arguments', async () => {
    expect(await echo.run({ text: 'hi' })).toEqual({
      success: true,
      data: { text: 'hi' },
    });
  });

  it('returns invalid arguments as an error result', async () => {
    const result = await echo.run({ text: 'too long' });
    expect(result.success).toBe(false);
  });

  it('returns a thrown error as an error result', async () => {
    expect(await echo.run({ text: 'boom' })).toEqual({
      success: false,
      error: 'Exploded',
    });
  });
});

describe('serializeToolResult', () => {
  it('sends the data, or only the error', () => {
    expect(serializeToolResult({ success: true, data: { a: 1 } })).toBe(
      '{"a":1}',
    );
    expect(serializeToolResult({ success: false, error: 'x' })).toBe(
      '{"error":"x"}',
    );
  });
});
