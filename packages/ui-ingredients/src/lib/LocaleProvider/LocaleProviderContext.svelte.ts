import type {Locale} from '@zag-js/i18n-utils';
import {createSafeContext} from '../createSafeContext.svelte.js';
import type {Accessor} from '../types.js';

export const [getLocaleContext, setLocaleContext] = createSafeContext<Accessor<Locale>>();
