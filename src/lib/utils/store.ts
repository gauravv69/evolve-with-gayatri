import { useSyncExternalStore } from 'react';

/**
 * Tiny observable store used by the mock repositories.
 * When Supabase arrives, swap the repositories for ones that call the API
 * and replace these hooks with a data-fetching layer if desired.
 */
export interface Store<T> {
  get: () => T;
  set: (updater: (prev: T) => T) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<T>(initial: T): Store<T> {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set: (updater) => {
      state = updater(state);
      listeners.forEach((l) => l());
    },
    subscribe: (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}

export const uid = (prefix: string): string => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
export const delay = (ms = 250): Promise<void> => new Promise((r) => setTimeout(r, ms));
