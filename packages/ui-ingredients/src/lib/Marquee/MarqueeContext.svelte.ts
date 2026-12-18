import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateMarqueeReturn} from './createMarquee.svelte.js';

export const [getMarqueeContext, setMarqueeContext] =
  createContext<Accessor<CreateMarqueeReturn>>();
