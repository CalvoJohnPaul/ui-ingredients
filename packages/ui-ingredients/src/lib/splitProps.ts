import {omit, pick} from 'es-toolkit';
import type {Simplify} from 'type-fest';

/**
 * Split props into two objects: the requested keys first, then the remaining
 * props. Use `$derived` in Svelte to keep both objects in sync with `$props()`.
 *
 * @example
 * ```ts
 * import {splitProps} from 'ui-ingredients';
 *
 * const props = {variant: 'outline', type: 'button', disabled: true};
 * const [styleProps, buttonProps] = splitProps(props, ['variant']);
 * // styleProps: {variant: 'outline'}
 * // buttonProps: {type: 'button', disabled: true}
 * ```
 */
export function splitProps<T extends object, K extends keyof T>(
  props: T,
  keys: K[],
): [Simplify<Pick<T, K>>, Simplify<Omit<T, K>>] {
  const picked = pick(props, keys);
  const omitted = omit(props, keys);
  return [picked, omitted];
}
