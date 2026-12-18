import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreatePopoverReturn} from './createPopover.svelte.js';

export const [getPopoverContext, setPopoverContext] =
  createContext<Accessor<CreatePopoverReturn>>();
