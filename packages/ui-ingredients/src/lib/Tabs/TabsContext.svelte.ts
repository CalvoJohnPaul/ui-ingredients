import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateTabsReturn} from './createTabs.svelte.js';

export const [getTabsContext, setTabsContext] = createContext<Accessor<CreateTabsReturn>>();
