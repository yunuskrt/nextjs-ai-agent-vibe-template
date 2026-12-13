import type {
  ProviderAdapter,
  ToolCall,
  ToolCallResult,
} from '@/lib/agent/types';

export type ScriptedStep = { text?: string; calls?: ToolCall[] };

// A fake model for tests: step N replays reply N, the last one repeats
export const createScriptedAdapter = (steps: ScriptedStep[]) => {
  const received: ToolCallResult[][] = [];
  let stepCount = 0;

  const adapter: ProviderAdapter = {
    step: async (onText) => {
      const step = steps[Math.min(stepCount, steps.length - 1)];
      stepCount++;
      if (step.text) onText(step.text);
      return step.calls ?? [];
    },
    addToolResults: (results) => {
      received.push(results);
    },
  };

  return { adapter, received, getStepCount: () => stepCount };
};
