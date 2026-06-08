/**
 * Format a number as currency.
 * @param {number} amount
 * @param {string} currency - ISO 4217 currency code (default: 'USD')
 * @param {string} locale - BCP 47 locale string (default: 'en-US')
 * @returns {string}
 */
export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return '';
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Format a date into a human-readable string.
 * @param {Date|string|number} date
 * @param {object} options - Intl.DateTimeFormat options
 * @param {string} locale
 * @returns {string}
 */
export function formatDate(date, options = {}, locale = 'en-US') {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) {
    return '';
  }
  const defaults = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Intl.DateTimeFormat(locale, { ...defaults, ...options }).format(d);
}

/**
 * Format a number with locale-aware separators.
 * @param {number} value
 * @param {object} options - Intl.NumberFormat options
 * @param {string} locale
 * @returns {string}
 */
export function formatNumber(value, options = {}, locale = 'en-US') {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '';
  }
  return new Intl.NumberFormat(locale, options).format(value);
}

/**
 * Truncate a string to a given length and append an ellipsis.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength = 50) {
  if (typeof str !== 'string') return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '...';
}

/**
 * Convert a string to title case.
 * @param {string} str
 * @returns {string}
 */
export function toTitleCase(str) {
  if (typeof str !== 'string') return '';
  return str.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
}

/**
 * Return a relative time string (e.g. "2 hours ago").
 * @param {Date|string|number} date
 * @param {string} locale
 * @returns {string}
 */
export function relativeTime(date, locale = 'en-US') {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';

  const now = Date.now();
  const diffMs = d.getTime() - now;
  const absDiffSec = Math.abs(diffMs) / 1000;

  const units = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['week', 60 * 60 * 24 * 7],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
    ['second', 1],
  ];

  for (const [unit, secondsInUnit] of units) {
    if (absDiffSec >= secondsInUnit || unit === 'second') {
      const value = Math.round(diffMs / 1000 / secondsInUnit);
      return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
        value,
        unit
      );
    }
  }

  return '';
}
