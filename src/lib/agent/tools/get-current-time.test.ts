import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCurrentTime } from '@/lib/agent/tools/get-current-time';

describe('get_current_time', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-15T12:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('uses UTC for an empty time zone', async () => {
    const result = await getCurrentTime.run({ time_zone: '' });
    expect(result).toMatchObject({
      success: true,
      data: { timeZone: 'UTC', iso: '2026-01-15T12:00:00.000Z' },
    });
  });

  it('formats the time in the given time zone', async () => {
    const result = await getCurrentTime.run({ time_zone: 'Europe/Istanbul' });
    expect(result.success && result.data).toMatchObject({
      timeZone: 'Europe/Istanbul',
      local: expect.stringContaining('3:00:00 PM'),
    });
  });

  it('returns an unknown time zone as an error result', async () => {
    const result = await getCurrentTime.run({ time_zone: 'Mars/Base' });
    expect(result.success).toBe(false);
  });
});
