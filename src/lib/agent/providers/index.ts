import 'server-only';
import type { Provider } from '@/lib/agent/config';
import type { CreateAdapter } from '@/lib/agent/types';

// Dynamic imports: only the chosen provider's SDK is loaded
export const loadAdapter = async (
  provider: Provider,
): Promise<CreateAdapter> => {
  switch (provider) {
    case 'gemini':
      return (await import('@/lib/agent/providers/gemini')).createGeminiAdapter;
    case 'openai':
      return (await import('@/lib/agent/providers/openai')).createOpenAIAdapter;
    case 'anthropic':
      return (await import('@/lib/agent/providers/anthropic'))
        .createAnthropicAdapter;
  }
};
