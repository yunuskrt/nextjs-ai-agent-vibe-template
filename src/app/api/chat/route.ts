import { AGENT_LIMITS, getAgentConfig } from '@/lib/agent/config';
import { runAgent } from '@/lib/agent/loop';
import { encodeEvent } from '@/lib/agent/ndjson';
import { SYSTEM_PROMPT } from '@/lib/agent/prompts/system-prompt';
import { loadAdapter } from '@/lib/agent/providers';
import { parseChatRequest } from '@/lib/agent/request';
import { runTool, tools } from '@/lib/agent/tools';
import type { AgentEvent } from '@/lib/agent/types';

// Seconds; must fit the hosting plan
export const maxDuration = 30;

export const POST = async (req: Request) => {
  const parsed = parseChatRequest(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start: async (controller) => {
      const emit = (event: AgentEvent) =>
        controller.enqueue(encoder.encode(encodeEvent(event)));
      try {
        const { provider, model } = getAgentConfig();
        const createAdapter = await loadAdapter(provider);
        const adapter = createAdapter({
          messages: parsed.data,
          system: SYSTEM_PROMPT,
          tools,
          model,
          maxOutputTokens: AGENT_LIMITS.maxOutputTokens,
        });
        await runAgent({
          adapter,
          runTool,
          emit,
          signal: req.signal,
          maxSteps: AGENT_LIMITS.maxSteps,
        });
        emit({ type: 'done' });
      } catch (error) {
        // Details stay in the server log, never in the browser
        console.error('[agent]', error);
        if (!req.signal.aborted) {
          emit({ type: 'error', message: 'Something went wrong.' });
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
};
