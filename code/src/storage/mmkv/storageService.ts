import { safeExecute } from './errorHandling';
import { storage } from './mmkvInstance';


/**
 * Type-safe Storage Service
 * Provides typed get/set methods with automatic JSON serialization
 */

// Generic get/set methods
export const StorageService = {
  // String methods
  setString: (key: string, value: string): void => {
    safeExecute(() => {
      storage.set(key, value);
    })
  },

  getString: (key: string): string | undefined => {
    return safeExecute(() => storage.getString(key));
  },

  // Number methods
  setNumber: (key: string, value: number): void => {
    safeExecute(() => {
      storage.set(key, value);
    });
  },

  getNumber: (key: string): number | undefined => {
    return safeExecute(() => storage.getNumber(key));
  },

  // Boolean methods
  setBoolean: (key: string, value: boolean): void => {
    safeExecute(() => {
      storage.set(key, value);
    });
  },

  getBoolean: (key: string): boolean | undefined => {
    return safeExecute(() => storage.getBoolean(key));
  },

  // Object methods (with JSON serialization)
  setObject: <T>(key: string, value: T): void => {
    safeExecute(() => {
      storage.set(key, JSON.stringify(value));
    });
  },

  getObject: <T>(key: string): T | undefined => {
    return safeExecute(() => {
      const value = storage.getString(key);
      if (!value) return undefined;
      try {
        return JSON.parse(value) as T;
      } catch {
        return undefined;
      }
    });
  },

  // Delete method
  delete: (key: string): void => {
    safeExecute(() => {
      storage.remove(key);
    });
  },

  // Clear all storage
  clearAll: (): void => {
    safeExecute(() => {
      storage.clearAll();
    });
  },

  // Check if key exists
  contains: (key: string): boolean => {
    return safeExecute(() => storage.contains(key), false);
  },

  // Get all keys
  getAllKeys: (): string[] => {
    return safeExecute(() => storage.getAllKeys(), []);
  },
};

