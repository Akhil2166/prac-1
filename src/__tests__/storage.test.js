import { describe, it, expect, beforeEach, vi } from 'vitest';
import storage from '../lib/storage';

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe('get', () => {
    it('returns parsed value for existing key', () => {
      localStorage.setItem('key', JSON.stringify({ a: 1 }));
      expect(storage.get('key')).toEqual({ a: 1 });
    });

    it('returns fallback for missing key', () => {
      expect(storage.get('missing', 'default')).toBe('default');
    });

    it('returns null as default fallback', () => {
      expect(storage.get('missing')).toBeNull();
    });

    it('returns fallback on parse error', () => {
      localStorage.setItem('bad', '{invalid json');
      expect(storage.get('bad', 'fallback')).toBe('fallback');
    });

    it('handles stored strings', () => {
      localStorage.setItem('str', JSON.stringify('hello'));
      expect(storage.get('str')).toBe('hello');
    });

    it('handles stored numbers', () => {
      localStorage.setItem('num', JSON.stringify(42));
      expect(storage.get('num')).toBe(42);
    });

    it('handles stored arrays', () => {
      localStorage.setItem('arr', JSON.stringify([1, 2, 3]));
      expect(storage.get('arr')).toEqual([1, 2, 3]);
    });

    it('handles stored booleans', () => {
      localStorage.setItem('bool', JSON.stringify(false));
      expect(storage.get('bool', true)).toBe(false);
    });
  });

  describe('set', () => {
    it('stores a value and returns true', () => {
      expect(storage.set('key', { a: 1 })).toBe(true);
      expect(localStorage.getItem('key')).toBe('{"a":1}');
    });

    it('stores strings', () => {
      storage.set('s', 'hello');
      expect(JSON.parse(localStorage.getItem('s'))).toBe('hello');
    });

    it('stores arrays', () => {
      storage.set('arr', [1, 2]);
      expect(JSON.parse(localStorage.getItem('arr'))).toEqual([1, 2]);
    });

    it('returns false when setItem throws', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('quota exceeded');
      });
      expect(storage.set('key', 'value')).toBe(false);
    });
  });

  describe('remove', () => {
    it('removes an existing key and returns true', () => {
      localStorage.setItem('key', '"value"');
      expect(storage.remove('key')).toBe(true);
      expect(localStorage.getItem('key')).toBeNull();
    });

    it('returns true even for non-existent key', () => {
      expect(storage.remove('nonexistent')).toBe(true);
    });

    it('returns false when removeItem throws', () => {
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('error');
      });
      expect(storage.remove('key')).toBe(false);
    });
  });

  describe('clear', () => {
    it('clears all data and returns true', () => {
      localStorage.setItem('a', '1');
      localStorage.setItem('b', '2');
      expect(storage.clear()).toBe(true);
      expect(localStorage.length).toBe(0);
    });

    it('returns false when clear throws', () => {
      vi.spyOn(Storage.prototype, 'clear').mockImplementation(() => {
        throw new Error('error');
      });
      expect(storage.clear()).toBe(false);
    });
  });
});
