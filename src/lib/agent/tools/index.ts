import 'server-only';
import { getCurrentTime } from '@/lib/agent/tools/get-current-time';
import type { AgentTool, ToolResult } from '@/lib/agent/types';

// Sent with every request: the model can call any tool listed here
export const tools: AgentTool[] = [getCurrentTime];

export const runTool = async (
  name: string,
  rawArgs: unknown,
): Promise<ToolResult> => {
  const tool = tools.find((t) => t.name === name);
  if (!tool) return { success: false, error: `Unknown tool: ${name}` };
  return tool.run(rawArgs);
};
