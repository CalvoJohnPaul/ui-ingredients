import {createContext as createSvelteContext} from 'svelte';

/**
 * Create a Svelte context whose getter returns `null` when no provider is
 * available. Define the pair once at module scope so both sides share a key.
 *
 * @example
 * ```ts
 * export const [getTheme, setTheme] = createSafeContext<'light' | 'dark'>();
 * ```
 */
export function createSafeContext<T>(): [() => T | null, (context: T) => T | null] {
  const [_get, set] = createSvelteContext<T>();

  const get = () => {
    try {
      return _get();
    } catch {
      return null;
    }
  };

  return [get, set];
}
