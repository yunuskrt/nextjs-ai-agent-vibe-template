import { describe, expect, it } from 'vitest';
import { AGENT_LIMITS } from '@/lib/agent/config';
import { parseChatRequest } from '@/lib/agent/request';

describe('parseChatRequest', () => {
  it('accepts a history that ends with the user', () => {
    const messages = [{ role: 'user', content: 'Hi' }];
    expect(parseChatRequest({ messages })).toEqual({
      success: true,
      data: messages,
    });
  });

  it('drops empty and leading assistant messages', () => {
    const result = parseChatRequest({
      messages: [
        { role: 'assistant', content: 'Welcome' },
        { role: 'user', content: 'Hi' },
        { role: 'assistant', content: ' ' },
        { role: 'user', content: 'Again' },
      ],
    });
    expect(result.success && result.data.map((m) => m.content)).toEqual([
      'Hi',
      'Again',
    ]);
  });

  it('rejects a history that ends with the assistant', () => {
    const messages = [
      { role: 'user', content: 'Hi' },
      { role: 'assistant', content: 'Hello' },
    ];
    expect(parseChatRequest({ messages }).success).toBe(false);
  });

  it('rejects bodies over the limits', () => {
    const long = 'x'.repeat(AGENT_LIMITS.maxMessageChars + 1);
    const tooMany = Array.from(
      { length: AGENT_LIMITS.maxMessages + 1 },
      () => ({
        role: 'user',
        content: 'Hi',
      }),
    );
    expect(
      parseChatRequest({ messages: [{ role: 'user', content: long }] }),
    ).toMatchObject({ success: false });
    expect(parseChatRequest({ messages: tooMany }).success).toBe(false);
    expect(parseChatRequest(null).success).toBe(false);
  });
});
