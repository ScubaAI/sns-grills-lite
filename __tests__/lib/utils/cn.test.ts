import { describe, it, expect } from '@jest/globals';
import { cn } from '@/lib/utils/cn';

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('filters falsy values', () => {
    expect(cn('a', false, 'b', undefined, 'c')).toBe('a b c');
  });

  it('merges conflicting Tailwind classes with tailwind-merge', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
    expect(cn('bg-white', 'bg-black')).toBe('bg-black');
  });

  it('keeps non-conflicting classes together', () => {
    expect(cn('flex', 'items-center', 'justify-between')).toBe(
      'flex items-center justify-between'
    );
  });

  it('handles arrays and objects from clsx', () => {
    expect(cn(['a', 'b'], { c: true, d: false })).toBe('a b c');
  });
});
