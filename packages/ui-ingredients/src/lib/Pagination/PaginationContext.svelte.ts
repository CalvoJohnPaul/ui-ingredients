import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreatePaginationReturn} from './createPagination.svelte.js';

export const [getPaginationContext, setPaginationContext] =
  createContext<Accessor<CreatePaginationReturn>>();
