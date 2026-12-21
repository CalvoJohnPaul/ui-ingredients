import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateTableOfContentsReturn} from './createTableOfContents.svelte.js';

export const [getTableOfContentsContext, setTableOfContentsContext] =
  createContext<Accessor<CreateTableOfContentsReturn>>();

import type {ItemProps} from '@zag-js/toc';
export const [getTableOfContentsItemPropsContext, setTableOfContentsItemPropsContext] =
  createContext<Accessor<ItemProps>>();
