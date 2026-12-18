import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateSplitterReturn} from './createSplitter.svelte.js';

export const [getSplitterContext, setSplitterContext] =
  createContext<Accessor<CreateSplitterReturn>>();
