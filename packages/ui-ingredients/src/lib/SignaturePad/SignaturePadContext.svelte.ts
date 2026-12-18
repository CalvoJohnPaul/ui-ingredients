import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateSignaturePadReturn} from './createSignaturePad.svelte.js';

export const [getSignaturePadContext, setSignaturePadContext] =
  createContext<Accessor<CreateSignaturePadReturn>>();
