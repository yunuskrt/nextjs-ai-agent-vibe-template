// Types only: safe to import from client and server code

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

export type AgentEvent =
  | { type: 'text'; delta: string }
  | { type: 'tool'; name: string; status: 'running' | 'done' | 'error' }
  | { type: 'done' }
  | { type: 'error'; message: string };

export type ToolResult =
  { success: true; data: unknown } | { success: false; error: string };

export type AgentTool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  run: (rawArgs: unknown) => Promise<ToolResult>;
};

export type ToolCall = { id: string; name: string; args: unknown };

export type ToolCallResult = { call: ToolCall; result: ToolResult };

export type ProviderAdapter = {
  step: (
    onText: (delta: string) => void,
    signal: AbortSignal,
  ) => Promise<ToolCall[]>;
  addToolResults: (results: ToolCallResult[]) => void;
};

export type AdapterOptions = {
  messages: ChatMessage[];
  system: string;
  tools: AgentTool[];
  model: string;
  maxOutputTokens: number;
};

export type CreateAdapter = (options: AdapterOptions) => ProviderAdapter;
