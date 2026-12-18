import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateFloatingPanelReturn} from './createFloatingPanel.svelte.js';

export const [getFloatingPanelContext, setFloatingPanelContext] =
  createContext<Accessor<CreateFloatingPanelReturn>>();
