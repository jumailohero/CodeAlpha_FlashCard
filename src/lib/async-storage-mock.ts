/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Simple AsyncStorage mock for web fallback inside the Vite compiler environment
const AsyncStorageMock = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(key);
      }
    } catch (e) {
      console.warn('Storage mock getItem error:', e);
    }
    return null;
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn('Storage mock setItem error:', e);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch (e) {
      console.warn('Storage mock removeItem error:', e);
    }
  },
  clear: async (): Promise<void> => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.clear();
      }
    } catch (e) {
      console.warn('Storage mock clear error:', e);
    }
  },
};

export default AsyncStorageMock;
