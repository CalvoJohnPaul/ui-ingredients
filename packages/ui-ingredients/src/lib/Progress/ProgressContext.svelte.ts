import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateProgressReturn} from './createProgress.svelte.js';

export const [getProgressContext, setProgressContext] =
  createContext<Accessor<CreateProgressReturn>>();
