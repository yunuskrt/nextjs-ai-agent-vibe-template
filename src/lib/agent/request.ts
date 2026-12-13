import 'server-only';
import { z } from 'zod';
import { AGENT_LIMITS } from '@/lib/agent/config';
import type { ChatMessage } from '@/lib/agent/types';

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(AGENT_LIMITS.maxMessageChars),
      }),
    )
    .min(1)
    .max(AGENT_LIMITS.maxMessages),
});

type ParseResult =
  { success: true; data: ChatMessage[] } | { success: false; error: string };

export const parseChatRequest = (body: unknown): ParseResult => {
  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) return { success: false, error: 'Invalid request' };

  // Providers need a history that starts and ends with a user turn
  const messages = parsed.data.messages.filter((m) => m.content.trim());
  const firstUser = messages.findIndex((m) => m.role === 'user');
  const history = firstUser === -1 ? [] : messages.slice(firstUser);
  if (history.at(-1)?.role !== 'user') {
    return { success: false, error: 'The last message must be from the user' };
  }
  return { success: true, data: history };
};
