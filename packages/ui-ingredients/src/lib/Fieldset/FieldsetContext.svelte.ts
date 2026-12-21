import {createSafeContext} from '../createSafeContext.svelte.js';
import type {Accessor} from '../types.js';
import type {CreateFieldsetReturn} from './createFieldset.svelte.js';

export const [getFieldsetContext, setFieldsetContext] =
  createSafeContext<Accessor<CreateFieldsetReturn>>();
