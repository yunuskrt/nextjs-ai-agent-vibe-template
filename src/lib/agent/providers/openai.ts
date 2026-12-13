import 'server-only';
import OpenAI from 'openai';
import { toResponseInputItems } from 'openai/lib/responses/ResponseInputItems';
import { serializeToolResult } from '@/lib/agent/tools/define-tool';
import type { CreateAdapter } from '@/lib/agent/types';

const parseArguments = (json: string): unknown => {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
};

export const createOpenAIAdapter: CreateAdapter = ({
  messages,
  system,
  tools,
  model,
  maxOutputTokens,
}) => {
  const client = new OpenAI();

  // strict: the arguments always match the schema (every field required)
  const openaiTools: OpenAI.Responses.Tool[] = tools.map((t) => ({
    type: 'function',
    name: t.name,
    description: t.description,
    parameters: t.parameters,
    strict: true,
  }));

  const input: OpenAI.Responses.ResponseInput = messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  return {
    step: async (onText, signal) => {
      const stream = await client.responses.create(
        {
          model,
          instructions: system,
          input,
          tools: openaiTools,
          max_output_tokens: maxOutputTokens,
          reasoning: { effort: 'low' },
          // Stateless: history is resent, reasoning travels encrypted
          store: false,
          include: ['reasoning.encrypted_content'],
          stream: true,
        },
        { signal },
      );

      let response: OpenAI.Responses.Response | undefined;
      for await (const event of stream) {
        if (event.type === 'response.output_text.delta') onText(event.delta);
        else if (event.type === 'response.completed') response = event.response;
        else if (
          event.type === 'response.failed' ||
          event.type === 'response.incomplete'
        ) {
          throw new Error(`OpenAI ${event.type}`);
        } else if (event.type === 'error') throw new Error(event.message);
      }
      if (!response) throw new Error('OpenAI stream ended without a response');

      // Keep every output item: reasoning, messages and function calls
      input.push(...toResponseInputItems(response.output));

      return response.output
        .filter(
          (item): item is OpenAI.Responses.ResponseFunctionToolCall =>
            item.type === 'function_call',
        )
        .map((call) => ({
          id: call.call_id,
          name: call.name,
          args: parseArguments(call.arguments),
        }));
    },

    addToolResults: (results) => {
      for (const { call, result } of results) {
        input.push({
          type: 'function_call_output',
          call_id: call.id,
          output: serializeToolResult(result),
        });
      }
    },
  };
};
