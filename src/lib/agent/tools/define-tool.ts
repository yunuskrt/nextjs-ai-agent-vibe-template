import 'server-only';
import { z } from 'zod';
import type { AgentTool, ToolResult } from '@/lib/agent/types';

type ToolDefinition<S extends z.ZodObject> = {
  name: string;
  description: string;
  schema: S;
  execute: (args: z.infer<S>) => unknown | Promise<unknown>;
};

export const defineTool = <S extends z.ZodObject>(
  definition: ToolDefinition<S>,
): AgentTool => {
  const parameters = z.toJSONSchema(definition.schema) as Record<
    string,
    unknown
  >;
  // Providers don't accept the JSON Schema draft URL
  delete parameters.$schema;

  return {
    name: definition.name,
    description: definition.description,
    parameters,
    run: async (rawArgs) => {
      const parsed = definition.schema.safeParse(rawArgs ?? {});
      if (!parsed.success) {
        return {
          success: false,
          error: `Invalid arguments: ${parsed.error.message}`,
        };
      }
      try {
        return { success: true, data: await definition.execute(parsed.data) };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Tool failed';
        return { success: false, error: message };
      }
    },
  };
};

export const serializeToolResult = (result: ToolResult) =>
  JSON.stringify(result.success ? result.data : { error: result.error });
