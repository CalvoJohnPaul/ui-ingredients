import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateDateInputReturn} from './createDateInput.svelte.js';

export const [getDateInputContext, setDateInputContext] =
  createContext<Accessor<CreateDateInputReturn>>();
