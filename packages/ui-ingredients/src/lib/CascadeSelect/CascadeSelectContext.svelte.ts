import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateCascadeSelectReturn} from './createCascadeSelect.svelte.js';

export const [getCascadeSelectContext, setCascadeSelectContext] =
  createContext<Accessor<CreateCascadeSelectReturn>>();

import type {ItemProps} from '@zag-js/cascade-select';
export const [getCascadeSelectItemPropsContext, setCascadeSelectItemPropsContext] =
  createContext<Accessor<ItemProps>>();
