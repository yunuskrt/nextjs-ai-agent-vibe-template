import 'server-only';
import Anthropic from '@anthropic-ai/sdk';
import { serializeToolResult } from '@/lib/agent/tools/define-tool';
import type { CreateAdapter } from '@/lib/agent/types';

const REFUSAL_TEXT = "Sorry, I can't help with that.";

export const createAnthropicAdapter: CreateAdapter = ({
  messages,
  system,
  tools,
  model,
  maxOutputTokens,
}) => {
  const client = new Anthropic();

  const anthropicTools: Anthropic.Tool[] = tools.map((t) => ({
    name: t.name,
    description: t.description,
    input_schema: t.parameters as Anthropic.Tool.InputSchema,
  }));

  const history: Anthropic.MessageParam[] = messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  return {
    step: async (onText, signal) => {
      const stream = client.messages.stream(
        {
          model,
          max_tokens: maxOutputTokens,
          system,
          tools: anthropicTools,
          messages: history,
          output_config: { effort: 'low' },
        },
        { signal },
      );
      stream.on('text', onText);
      const message = await stream.finalMessage();

      if (message.stop_reason === 'refusal') {
        onText(REFUSAL_TEXT);
        return [];
      }

      const toolUses = message.content.filter(
        (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use',
      );
      if (toolUses.length === 0) return [];
      if (message.stop_reason === 'max_tokens') {
        throw new Error('Tool input cut off by max_tokens');
      }

      // Keep the full content: text, thinking and tool_use blocks
      history.push({ role: 'assistant', content: message.content });

      return toolUses.map((block) => ({
        id: block.id,
        name: block.name,
        args: block.input,
      }));
    },

    addToolResults: (results) => {
      // Every tool_use needs its tool_result in the next user message
      history.push({
        role: 'user',
        content: results.map(({ call, result }) => ({
          type: 'tool_result',
          tool_use_id: call.id,
          content: serializeToolResult(result),
          is_error: !result.success,
        })),
      });
    },
  };
};
