import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreatePasswordInputReturn} from './createPasswordInput.svelte.js';

export const [getPasswordInputContext, setPasswordInputContext] =
  createContext<Accessor<CreatePasswordInputReturn>>();
