import { describe, it, expect } from 'vitest';
import { cn } from '../lib/utils';

describe('cn', () => {
  it('merges simple class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional classes via clsx syntax', () => {
    expect(cn('base', false && 'hidden', 'extra')).toBe('base extra');
    expect(cn('base', true && 'visible')).toBe('base visible');
  });

  it('resolves Tailwind conflicts (last wins)', () => {
    expect(cn('p-4', 'p-2')).toBe('p-2');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('handles arrays of class names', () => {
    expect(cn(['foo', 'bar'], 'baz')).toBe('foo bar baz');
  });

  it('handles objects (clsx API)', () => {
    expect(cn({ hidden: true, visible: false })).toBe('hidden');
  });

  it('returns empty string for no arguments', () => {
    expect(cn()).toBe('');
  });

  it('filters out falsy values', () => {
    expect(cn(null, undefined, '', 0, 'valid')).toBe('valid');
  });

  it('merges responsive Tailwind classes correctly', () => {
    expect(cn('md:p-4', 'md:p-8')).toBe('md:p-8');
  });

  it('keeps non-conflicting Tailwind classes', () => {
    const result = cn('p-4', 'mx-2');
    expect(result).toContain('p-4');
    expect(result).toContain('mx-2');
  });
});
