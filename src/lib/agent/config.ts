import 'server-only';
import { z } from 'zod';

export const PROVIDERS = ['gemini', 'openai', 'anthropic'] as const;

export type Provider = (typeof PROVIDERS)[number];

// Check against each provider's model list when upgrading
export const DEFAULT_MODELS: Record<Provider, string> = {
  gemini: 'gemini-3.1-flash-lite',
  openai: 'gpt-6-luna',
  anthropic: 'claude-haiku-5-5',
};

export const AGENT_LIMITS = {
  maxSteps: 5,
  maxMessages: 30,
  maxMessageChars: 4000,
  maxOutputTokens: 4096,
} as const;

const MODEL_ENV: Record<Provider, string> = {
  gemini: 'GEMINI_MODEL',
  openai: 'OPENAI_MODEL',
  anthropic: 'ANTHROPIC_MODEL',
};

const ProviderSchema = z.enum(PROVIDERS).default('gemini');

const readEnv = (name: string) => process.env[name]?.trim() || undefined;

export const getAgentConfig = () => {
  const parsed = ProviderSchema.safeParse(readEnv('AI_PROVIDER'));
  if (!parsed.success) {
    throw new Error(`AI_PROVIDER must be one of: ${PROVIDERS.join(', ')}`);
  }
  const provider = parsed.data;
  const model = readEnv(MODEL_ENV[provider]) ?? DEFAULT_MODELS[provider];
  return { provider, model };
};
