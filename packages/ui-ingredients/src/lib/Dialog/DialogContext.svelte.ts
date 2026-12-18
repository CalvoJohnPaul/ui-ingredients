import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateDialogReturn} from './createDialog.svelte.js';

export const [getDialogContext, setDialogContext] = createContext<Accessor<CreateDialogReturn>>();
