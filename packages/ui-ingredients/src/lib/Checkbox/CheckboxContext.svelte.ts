import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateCheckboxReturn} from './createCheckbox.svelte.js';

export const [getCheckboxContext, setCheckboxContext] =
  createContext<Accessor<CreateCheckboxReturn>>();
