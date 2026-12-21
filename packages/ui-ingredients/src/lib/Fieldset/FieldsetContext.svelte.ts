import {createSafeContext} from '../createSafeContext.svelte.js';
import type {Accessor} from '../types.js';
import type {CreateFieldsetReturn} from './createFieldset.svelte.js';

export const [getFieldsetContext, setFieldsetContext] =
  createSafeContext<Accessor<CreateFieldsetReturn>>();

/**
 * Native controls inside a fieldset's first legend remain interactive so they
 * can re-enable the group. Custom controls inherit disabled state through Svelte
 * context, so we mirror that exception here while respecting disabled ancestors.
 * Keep this DOM-specific check internal to Fieldset.Root and Fieldset.Legend.
 */
export const [getLegendDisabledContext, setLegendDisabledContext] =
  createSafeContext<(legend: Element | null) => boolean>();
