import type {ItemProps} from '@zag-js/navigation-menu';
import {createContext} from 'svelte';
import {createSafeContext} from '../createSafeContext.svelte.js';
import type {Accessor} from '../types.js';
import type {CreateNavigationMenuReturn} from './createNavigationMenu.svelte.js';

export const [getNavigationMenuContext, setNavigationMenuContext] =
  createContext<Accessor<CreateNavigationMenuReturn>>();
export const [getNavigationMenuItemContext, setNavigationMenuItemContext] =
  createSafeContext<Accessor<ItemProps>>();
export const [getViewportValue, setViewportValue] = createSafeContext<Accessor<string | null>>();
