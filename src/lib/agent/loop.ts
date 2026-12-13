import 'server-only';
import type {
  AgentEvent,
  ProviderAdapter,
  ToolCallResult,
  ToolResult,
} from '@/lib/agent/types';

export const STEP_LIMIT_NOTICE = '\n\n(Stopped: too many tool steps.)';

type Options = {
  adapter: ProviderAdapter;
  runTool: (name: string, rawArgs: unknown) => Promise<ToolResult>;
  emit: (event: AgentEvent) => void;
  signal: AbortSignal;
  maxSteps: number;
};

export const runAgent = async ({
  adapter,
  runTool,
  emit,
  signal,
  maxSteps,
}: Options) => {
  for (let step = 0; step < maxSteps; step++) {
    const calls = await adapter.step(
      (delta) => emit({ type: 'text', delta }),
      signal,
    );
    if (calls.length === 0) return;

    const results: ToolCallResult[] = [];
    for (const call of calls) {
      signal.throwIfAborted();
      emit({ type: 'tool', name: call.name, status: 'running' });
      const result = await runTool(call.name, call.args);
      const status = result.success ? 'done' : 'error';
      emit({ type: 'tool', name: call.name, status });
      results.push({ call, result });
    }
    adapter.addToolResults(results);
  }
  emit({ type: 'text', delta: STEP_LIMIT_NOTICE });
};
