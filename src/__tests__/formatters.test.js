import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  truncate,
  toTitleCase,
  relativeTime,
} from '../lib/formatters';

describe('formatCurrency', () => {
  it('formats USD by default', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('formats negative amounts', () => {
    expect(formatCurrency(-50)).toBe('-$50.00');
  });

  it('returns empty string for NaN', () => {
    expect(formatCurrency(NaN)).toBe('');
  });

  it('returns empty string for non-number', () => {
    expect(formatCurrency('abc')).toBe('');
    expect(formatCurrency(null)).toBe('');
  });

  it('supports EUR currency', () => {
    const result = formatCurrency(100, 'EUR', 'de-DE');
    expect(result).toContain('100');
  });
});

describe('formatDate', () => {
  it('formats a Date object', () => {
    const date = new Date('2024-01-15T00:00:00Z');
    const result = formatDate(date);
    expect(result).toContain('Jan');
    expect(result).toContain('15');
    expect(result).toContain('2024');
  });

  it('formats a date string', () => {
    const result = formatDate('2024-06-01');
    expect(result).toContain('2024');
  });

  it('formats a timestamp', () => {
    const result = formatDate(1700000000000);
    expect(result).toContain('2023');
  });

  it('returns empty string for invalid date', () => {
    expect(formatDate('not-a-date')).toBe('');
    expect(formatDate(NaN)).toBe('');
  });

  it('accepts custom options', () => {
    const date = new Date('2024-03-10');
    const result = formatDate(date, { weekday: 'long' });
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('formatNumber', () => {
  it('formats with separators', () => {
    expect(formatNumber(1000000)).toBe('1,000,000');
  });

  it('formats decimals', () => {
    expect(formatNumber(3.14159, { maximumFractionDigits: 2 })).toBe('3.14');
  });

  it('returns empty string for NaN', () => {
    expect(formatNumber(NaN)).toBe('');
  });

  it('returns empty string for non-number', () => {
    expect(formatNumber('hello')).toBe('');
  });

  it('formats zero', () => {
    expect(formatNumber(0)).toBe('0');
  });

  it('formats negative numbers', () => {
    expect(formatNumber(-42)).toBe('-42');
  });
});

describe('truncate', () => {
  it('returns short strings unchanged', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates long strings and adds ellipsis', () => {
    expect(truncate('hello world', 5)).toBe('hello...');
  });

  it('handles exact length', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('uses default maxLength of 50', () => {
    const long = 'a'.repeat(60);
    const result = truncate(long);
    expect(result.length).toBe(53); // 50 + '...'
  });

  it('returns empty string for non-string', () => {
    expect(truncate(null)).toBe('');
    expect(truncate(123)).toBe('');
  });

  it('trims trailing whitespace before ellipsis', () => {
    expect(truncate('hello world test', 6)).toBe('hello...');
  });
});

describe('toTitleCase', () => {
  it('converts lowercase to title case', () => {
    expect(toTitleCase('hello world')).toBe('Hello World');
  });

  it('handles mixed case', () => {
    expect(toTitleCase('hELLO wORLD')).toBe('Hello World');
  });

  it('handles single word', () => {
    expect(toTitleCase('test')).toBe('Test');
  });

  it('returns empty string for empty input', () => {
    expect(toTitleCase('')).toBe('');
  });

  it('returns empty string for non-string', () => {
    expect(toTitleCase(null)).toBe('');
    expect(toTitleCase(42)).toBe('');
  });
});

describe('relativeTime', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns "just now" or equivalent for recent times', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1700000000000);
    const result = relativeTime(new Date(1700000000000 - 2000));
    expect(result).toBeTruthy();
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns relative string for past dates', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1700000000000);
    // 2 hours ago
    const result = relativeTime(new Date(1700000000000 - 2 * 60 * 60 * 1000));
    expect(result).toContain('2');
    expect(result.toLowerCase()).toContain('hour');
  });

  it('returns relative string for future dates', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1700000000000);
    // in 3 days
    const result = relativeTime(
      new Date(1700000000000 + 3 * 24 * 60 * 60 * 1000)
    );
    expect(result).toContain('3');
    expect(result.toLowerCase()).toContain('day');
  });

  it('returns empty string for invalid date', () => {
    expect(relativeTime('bad-date')).toBe('');
  });

  it('handles year-scale differences', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1700000000000);
    const twoYearsAgo = new Date(
      1700000000000 - 2 * 365 * 24 * 60 * 60 * 1000
    );
    const result = relativeTime(twoYearsAgo);
    expect(result).toContain('2');
    expect(result.toLowerCase()).toContain('year');
  });
});
