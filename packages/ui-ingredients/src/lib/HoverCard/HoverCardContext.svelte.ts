import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateHoverCardReturn} from './createHoverCard.svelte.js';

export const [getHoverCardContext, setHoverCardContext] =
  createContext<Accessor<CreateHoverCardReturn>>();
