/**
 * Safe wrapper around localStorage.
 * Returns null on error instead of throwing.
 */

const storage = {
  /**
   * Get a value from localStorage (parsed from JSON).
   * @param {string} key
   * @param {*} fallback - returned when key is missing or parsing fails
   * @returns {*}
   */
  get(key, fallback = null) {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  },

  /**
   * Set a value in localStorage (serialized as JSON).
   * @param {string} key
   * @param {*} value
   * @returns {boolean} true on success
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Remove a key from localStorage.
   * @param {string} key
   * @returns {boolean} true on success
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Clear all localStorage data.
   * @returns {boolean} true on success
   */
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch {
      return false;
    }
  },
};

export default storage;
