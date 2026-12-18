import {createSafeContext} from '../createSafeContext.svelte.js';
import type {Accessor} from '../types.js';
import type {CreateFieldReturn} from './createField.svelte.js';

export const [getFieldContext, setFieldContext] = createSafeContext<Accessor<CreateFieldReturn>>();
