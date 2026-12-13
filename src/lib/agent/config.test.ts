import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_MODELS, getAgentConfig } from '@/lib/agent/config';

describe('getAgentConfig', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('defaults to Gemini and its default model', () => {
    vi.stubEnv('AI_PROVIDER', '');
    vi.stubEnv('GEMINI_MODEL', '');
    expect(getAgentConfig()).toEqual({
      provider: 'gemini',
      model: DEFAULT_MODELS.gemini,
    });
  });

  it("uses the chosen provider's model override", () => {
    vi.stubEnv('AI_PROVIDER', 'anthropic');
    vi.stubEnv('ANTHROPIC_MODEL', 'claude-test');
    expect(getAgentConfig()).toEqual({
      provider: 'anthropic',
      model: 'claude-test',
    });
  });

  it('rejects an unknown provider', () => {
    vi.stubEnv('AI_PROVIDER', 'other');
    expect(() => getAgentConfig()).toThrow(/AI_PROVIDER/);
  });
});
