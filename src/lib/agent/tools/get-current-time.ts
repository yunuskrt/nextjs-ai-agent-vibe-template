import 'server-only';
import { z } from 'zod';
import { defineTool } from '@/lib/agent/tools/define-tool';

export const getCurrentTime = defineTool({
  name: 'get_current_time',
  description:
    'Returns the current date and time in a time zone. Use it whenever an answer depends on today\'s date or the current time. Pass "" for UTC.',
  schema: z.object({
    time_zone: z
      .string()
      .describe('An IANA time zone such as "Europe/Istanbul", or "" for UTC.'),
  }),
  execute: ({ time_zone }) => {
    const timeZone = time_zone.trim() || 'UTC';
    const now = new Date();
    const local = new Intl.DateTimeFormat('en-US', {
      timeZone,
      dateStyle: 'full',
      timeStyle: 'long',
    }).format(now);
    return { timeZone, iso: now.toISOString(), local };
  },
});
