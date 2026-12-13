import { describe, expect, it, vi } from 'vitest';
import { runAgent, STEP_LIMIT_NOTICE } from '@/lib/agent/loop';
import {
  createScriptedAdapter,
  type ScriptedStep,
} from '@/lib/agent/testing/scripted-adapter';
import type { AgentEvent, ToolResult } from '@/lib/agent/types';

const CALL = { id: 'call-1', name: 'get_current_time', args: {} };

const run = async (
  steps: ScriptedStep[],
  toolResult: ToolResult = { success: true, data: { ok: true } },
  signal = new AbortController().signal,
) => {
  const events: AgentEvent[] = [];
  const scripted = createScriptedAdapter(steps);
  const runTool = vi.fn(async () => toolResult);
  await runAgent({
    adapter: scripted.adapter,
    runTool,
    emit: (event) => events.push(event),
    signal,
    maxSteps: 3,
  });
  return { events, runTool, ...scripted };
};

describe('runAgent', () => {
  it('ends after a reply without tool calls', async () => {
    const { events, runTool } = await run([{ text: 'Hello' }]);
    expect(events).toEqual([{ type: 'text', delta: 'Hello' }]);
    expect(runTool).not.toHaveBeenCalled();
  });

  it('runs a requested tool and sends its result back', async () => {
    const { events, runTool, received } = await run([
      { calls: [CALL] },
      { text: 'Done' },
    ]);
    expect(runTool).toHaveBeenCalledWith('get_current_time', {});
    expect(received).toEqual([
      [{ call: CALL, result: { success: true, data: { ok: true } } }],
    ]);
    expect(events).toEqual([
      { type: 'tool', name: 'get_current_time', status: 'running' },
      { type: 'tool', name: 'get_current_time', status: 'done' },
      { type: 'text', delta: 'Done' },
    ]);
  });

  it('reports a failed tool and still sends the error back', async () => {
    const failure: ToolResult = { success: false, error: 'Bad input' };
    const { events, received } = await run(
      [{ calls: [CALL] }, { text: 'Sorry' }],
      failure,
    );
    expect(events[1]).toEqual({
      type: 'tool',
      name: 'get_current_time',
      status: 'error',
    });
    expect(received[0][0].result).toEqual(failure);
  });

  it('stops at maxSteps with a notice', async () => {
    const { events, getStepCount } = await run([{ calls: [CALL] }]);
    expect(getStepCount()).toBe(3);
    expect(events.at(-1)).toEqual({ type: 'text', delta: STEP_LIMIT_NOTICE });
  });

  it('runs no tool once the request is aborted', async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(
      run([{ calls: [CALL] }], undefined, controller.signal),
    ).rejects.toThrow();
  });
});
