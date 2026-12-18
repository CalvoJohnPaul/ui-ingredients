import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateSwitchReturn} from './createSwitch.svelte.js';

export const [getSwitchContext, setSwitchContext] = createContext<Accessor<CreateSwitchReturn>>();
