/**
 * Check at compile time that a list includes every key of `T` and no unknown
 * keys. Useful for keeping `splitProps` in sync with a component's options.
 *
 * @example
 * ```ts
 * const keys = defineKeyset<{id: string; disabled?: boolean}>()(['id', 'disabled']);
 * ```
 */
export const defineKeyset =
  <T>() =>
  <K extends readonly (keyof T)[]>(keys: keyof T extends K[number] ? K : never) =>
    keys;
