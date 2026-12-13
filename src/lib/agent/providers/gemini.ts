import 'server-only';
import {
  GoogleGenAI,
  type Content,
  type FunctionDeclaration,
  type Part,
} from '@google/genai';
import type { CreateAdapter, ToolCall } from '@/lib/agent/types';

export const createGeminiAdapter: CreateAdapter = ({
  messages,
  system,
  tools,
  model,
  maxOutputTokens,
}) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const functionDeclarations: FunctionDeclaration[] = tools.map((t) => ({
    name: t.name,
    description: t.description,
    parametersJsonSchema: t.parameters,
  }));

  // Gemini calls the assistant role "model"
  const contents: Content[] = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  return {
    step: async (onText, signal) => {
      const stream = await ai.models.generateContentStream({
        model,
        contents,
        config: {
          systemInstruction: system,
          tools: [{ functionDeclarations }],
          maxOutputTokens,
          abortSignal: signal,
        },
      });

      const parts: Part[] = [];
      for await (const chunk of stream) {
        for (const part of chunk.candidates?.[0]?.content?.parts ?? []) {
          parts.push(part);
          if (part.text && !part.thought) onText(part.text);
        }
      }
      // Keep every part: the next step needs the thought signatures
      contents.push({ role: 'model', parts });

      return parts.flatMap((part): ToolCall[] =>
        part.functionCall
          ? [
              {
                id: part.functionCall.id ?? '',
                name: part.functionCall.name ?? '',
                args: part.functionCall.args,
              },
            ]
          : [],
      );
    },

    addToolResults: (results) => {
      // All results of one step go back as one user turn
      contents.push({
        role: 'user',
        parts: results.map(({ call, result }) => ({
          functionResponse: {
            id: call.id || undefined,
            name: call.name,
            response: result.success
              ? { output: result.data }
              : { error: result.error },
          },
        })),
      });
    },
  };
};
