import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('joins class names and skips empty values', () => {
    expect(cn('p-2', undefined, 'text-sm')).toBe('p-2 text-sm');
  });

  it('lets the later Tailwind class win a conflict', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
  });
});
